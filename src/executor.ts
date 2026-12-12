import { AccessLevelError, ApiError, CancelledError, DeadlineExceededError, DecodeError, ExecutorError, HttpError, isJsonObject, keyHint, NoUsableKeysError, TransportError } from "./errors.ts";
import { defaultExecutorConfig, redactedConfig, validateExecutorConfig, type ExecutorConfigInput } from "./config.ts";
import { RateLimiter } from "./rate-limit.ts";
import { FetchTransport, buildUrl, type HttpTransport, type TransportResponse } from "./transport.ts";
import { sanitizeErrorMessage } from "./redact.ts";
import { V1Catalog } from "./v1-catalog.ts";
import { parseLosslessJson } from "./json.ts";
import { defaultRetryPolicy, tornErrorCodeInfo, type TornErrorAction } from "./generated/error-codes.ts";
import { accessLevelSatisfies, type AccessLevel } from "./generated/access-levels.ts";
import { decodeModel } from "./generated/runtime.ts";
import type { ResponseCache } from "./cache.ts";
import type { RequestPlanner } from "./planner.ts";
import type { ClientHooks, Decoder, ExecutedCall, ExecutionOptions, ExecutionReport, ExecutorConfig, JsonValue, PlannedRequest, PlanRequestData, RequestEvent, RequestPlan, Scheduler, SelectionFailure, SplitRequest, TextExecutionReport } from "./types.ts";

const INSPECT = Symbol.for("nodejs.util.inspect.custom");
export const defaultScheduler: Scheduler = {
  now: () => Date.now(),
  sleep(ms,signal) {
    signal?.throwIfAborted();
    return new Promise<void>((resolve,reject)=>{
      const done=()=>{signal?.removeEventListener("abort",aborted);resolve();};
      const timer=setTimeout(done,ms);
      const aborted=()=>{clearTimeout(timer);signal?.removeEventListener("abort",aborted);reject(signal?.reason);};
      signal?.addEventListener("abort",aborted,{once:true});
    });
  },
};

class Semaphore {
  #active=0;
  #waiters: Array<{resolve:()=>void;reject:(error:unknown)=>void;signal?:AbortSignal;abort:()=>void}>=[];
  constructor(readonly limit:number) {}
  async acquire(signal?:AbortSignal):Promise<()=>void> {
    signal?.throwIfAborted();
    if(this.#active<this.limit){this.#active++;return this.#release;}
    await new Promise<void>((resolve,reject)=>{
      const waiter={resolve,reject,signal,abort:()=>{
        const index=this.#waiters.indexOf(waiter);if(index>=0)this.#waiters.splice(index,1);
        reject(signal?.reason);
      }};
      this.#waiters.push(waiter);signal?.addEventListener("abort",waiter.abort,{once:true});
    });
    return this.#release;
  }
  #release=():void=>{
    const waiter=this.#waiters.shift();
    if(waiter){waiter.signal?.removeEventListener("abort",waiter.abort);waiter.resolve();} else this.#active--;
  };
}

/** Calls and waits on this client's single IP budget in one calendar minute (metrics). */
export interface IpUsage {minuteIndex:number;calls:number;waits:number;limit:number}
export interface ExecutorDependencies {
  scheduler?:Scheduler;
  onIpUsage?:(usage:IpUsage)=>void;
  /** Source of jitter in [0,1) (default Math.random). */
  random?:()=>number;
  /** Optional response cache; off unless supplied. */
  cache?:ResponseCache;
  /**
   * Cache TTL for requests the spec documents no cache metadata for (ms). Default {@link DEFAULT_CACHE_TTL_MS}: the spec's
   * global note "Every response is cached for 29 seconds".
   */
  cacheDefaultTtlMs?:number;
}
/** Upstream global response cache (Torn OpenAPI info: "Every response is cached for 29 seconds"), the fallback cache TTL. */
export const DEFAULT_CACHE_TTL_MS = 29_000;
/** Key states. */
export type KeyStateName = "healthy" | "rate_limited" | "disabled";
export interface KeyStateInfo {
  /** 0-based position of the key in the configured pool. */
  index: number;
  /** `***` + last four characters. */
  key: string;
  /** Same as `key`: the redacted hint. */
  keyHint: string;
  state: KeyStateName;
  /** Epoch ms when a rate-limited / temporarily disabled key becomes usable again. */
  until?: number;
  reason?: string;
  code?: number;
  /** Requests left in the key's (group's) rolling window. */
  remaining: number;
  access?: AccessLevel;
  /** Torn user id owning the key, once known from `key/info` (detectKeyOwners / detectKeyAccess). */
  ownerId?: string;
}
interface KeyRecord { key:string; disabled?:{reason:string;code?:number;until:number;error?:ApiError}; rateLimitedUntil?:number; ownerId?:string; detected?:boolean }
type Target = SplitRequest;
type Single = {value:JsonValue;call:ExecutedCall};
type Attempt = {response:TransportResponse;key:string;value?:JsonValue};
/** Per-call internals: the absolute deadline (scheduler clock) and the key a split request should stay on. */
type CallContext = {deadline?:number;preferKey?:string};

/** Next UTC midnight after `now` (code 14 disables a key until then). */
export function nextUtcMidnight(now:number):number { const d=new Date(now); return Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()+1); }
/** `Retry-After` as delay-seconds or an HTTP-date (relative to `now`), in ms; undefined when absent/invalid. */
export function retryAfterMs(response:Pick<TransportResponse,"headers">,now:number):number|undefined {
  const value=response.headers?.["retry-after"];if(value===undefined)return undefined;
  if(/^\s*\d+(\.\d+)?\s*$/.test(value))return Math.round(Number(value)*1000);
  const date=Date.parse(value);return Number.isNaN(date)?undefined:Math.max(0,date-now);
}
const describe=(target:Target)=>target.operation??`${target.resource}:${target.selections.join(",")||target.path}`;

/**
 * Sequential plan execution; independent concurrent calls share the same semaphore, key pool and quota state.
 * Retry, failover and rate-limit policy is driven by `spec/shared/error-codes.json`.
 */
export class RequestExecutor<T extends HttpTransport = FetchTransport> {
  readonly transport:T;
  readonly config:ExecutorConfig;
  readonly rateLimiter:RateLimiter;
  #keys:KeyRecord[];
  #cursor=0;
  #semaphore:Semaphore;
  #scheduler:Scheduler;
  #random:()=>number;
  #cache?:ResponseCache;
  #cacheDefaultTtlMs:number;
  #onIpUsage?:ExecutorDependencies["onIpUsage"];
  #metricsMinute?:number;
  #ipCalls=0;
  #ipWaits=0;
  #detecting?:Promise<void>;

  constructor(transport:T,apiKeys:Iterable<string>,input:ExecutorConfigInput={},deps:ExecutorDependencies={}) {
    const keys=[...apiKeys];
    if(!keys.length)throw new ExecutorError("no API keys configured",{kind:"NoApiKeys"});
    this.#keys=keys.map(key=>({key}));
    this.config=defaultExecutorConfig(input);validateExecutorConfig(this.config);
    this.transport=transport;this.rateLimiter=new RateLimiter(this.config.rateLimits);
    this.#semaphore=new Semaphore(this.config.maxInFlight);this.#scheduler=deps.scheduler??defaultScheduler;this.#onIpUsage=deps.onIpUsage;
    this.#random=deps.random??Math.random;this.#cache=deps.cache;this.#cacheDefaultTtlMs=deps.cacheDefaultTtlMs??DEFAULT_CACHE_TTL_MS;
  }
  static withDefaultTransport(apiKeys:Iterable<string>,input:ExecutorConfigInput={},deps:ExecutorDependencies={}):RequestExecutor<FetchTransport> {
    const config=defaultExecutorConfig(input);
    const transport=new FetchTransport({timeoutMs:config.timeoutMs,userAgent:config.userAgent});
    return new RequestExecutor(transport,apiKeys,config,deps);
  }
  get scheduler():Scheduler{return this.#scheduler;}
  /** The configured response cache, or undefined when caching is off. */
  get cache():ResponseCache|undefined{return this.#cache;}
  /** Fallback TTL (ms) for responses without spec cache metadata. */
  get cacheDefaultTtlMs():number{return this.#cacheDefaultTtlMs;}

  /** Per-key index, redacted id, state, remaining budget, access level and owner id (when known). */
  keyStates():KeyStateInfo[] {
    const now=this.#scheduler.now();
    return this.#keys.map((record,index)=>{
      const access=this.config.keyAccess[record.key];
      const base={index,key:keyHint(record.key)!,keyHint:keyHint(record.key)!,remaining:this.rateLimiter.remaining(record.key,now),...(access?{access}:{}),...(record.ownerId!==undefined?{ownerId:record.ownerId}:{})};
      const disabled=this.#disabled(record,now);
      if(disabled)return {...base,state:"disabled",reason:disabled.reason,...(disabled.code!==undefined?{code:disabled.code}:{}),...(Number.isFinite(disabled.until)?{until:disabled.until}:{})};
      if((record.rateLimitedUntil??0)>now)return {...base,state:"rate_limited",until:record.rateLimitedUntil!};
      return {...base,state:"healthy"};
    });
  }
  /** Look up the state of one configured key (by full key). */
  keyState(key:string):KeyStateInfo|undefined { const index=this.#keys.findIndex(record=>record.key===key); return index<0?undefined:this.keyStates()[index]; }
  #disabled(record:KeyRecord,now:number):KeyRecord["disabled"] {
    if(record.disabled&&record.disabled.until<=now)record.disabled=undefined;
    return record.disabled;
  }
  /** Re-enable every disabled key (for example after fixing a paused key). */
  resetKeyStates():void { for(const record of this.#keys){record.disabled=undefined;record.rateLimitedUntil=undefined;} }

  /**
   * Call `key/info` for every key, group keys of the same Torn user into one rate budget and record
   * each key's access level. Runs automatically before the first request when `detectKeyOwners` is enabled.
   */
  async detectKeyOwners(options:ExecutionOptions={},onlyUndetected=false):Promise<void> {
    for(const record of this.#keys){
      if(onlyUndetected&&record.detected)continue;
      try{
        const report=await this.executePlanWithOptions({resource:"key",requests:[{resource:"key",path:"/key/info",method:"GET",query:{},selections:["info"],strategy:"direct-endpoint",fallbackSplit:[],apiVersion:"v2",operation:"getKeyInfo"}]},{...options,apiKey:record.key,noCache:true});
        const info=isJsonObject(report.mergedJson)&&isJsonObject(report.mergedJson.info)?report.mergedJson.info:undefined;
        const user=info&&isJsonObject(info.user)?info.user.id:undefined;
        const type=info&&isJsonObject(info.access)?info.access.type:undefined;
        const level=({"Public Only":"public","Minimal Access":"minimal","Limited Access":"limited","Full Access":"full","Custom":"custom"} as Record<string,AccessLevel>)[String(type)];
        if(level)this.config.keyAccess[record.key]=level;
        if(user!==undefined&&user!==null)record.ownerId=String(user);
        record.detected=true;
      }catch(error){if(options.signal?.aborted)throw error;/* left ungrouped; retried before a later request */}
    }
    const owners=new Map<string,string[]>();
    for(const record of this.#keys)if(record.ownerId!==undefined)owners.set(record.ownerId,[...owners.get(record.ownerId)??[],record.key]);
    for(const [owner,keys] of owners)if(keys.length>1)this.rateLimiter.setKeyGroup(keys,`owner:${owner}`);
  }
  /** Torn user id owning `key`, when detected. */
  keyOwner(key:string):string|undefined { return this.#keys.find(record=>record.key===key)?.ownerId; }

  planAndExecute(planner:RequestPlanner,request:PlanRequestData):Promise<ExecutionReport>{return this.planAndExecuteWithOptions(planner,request,{});}
  planAndExecuteWithOptions(planner:RequestPlanner,request:PlanRequestData,options:ExecutionOptions={}):Promise<ExecutionReport>{return this.executePlanWithOptions(planner.plan(request),options);}
  planAndExecuteTextWithOptions(planner:RequestPlanner,request:PlanRequestData,options:ExecutionOptions={}):Promise<TextExecutionReport>{return this.executePlanTextWithOptions(planner.plan(request),options);}
  executePlan(plan:RequestPlan):Promise<ExecutionReport>{return this.executePlanWithOptions(plan,{});}
  async executePlanWithOptions(plan:RequestPlan,options:ExecutionOptions={}):Promise<ExecutionReport> {
    const context=this.#context(options);
    return this.#cancellable(options,context,async(options)=>{
      await this.#ensureDetected(options,context);
      let mergedJson:JsonValue={};const calls:ExecutedCall[]=[];const selectionErrors:Record<string,Error>={};
      for(const request of plan.requests) {
        options.signal?.throwIfAborted();
        try {
          const single=await this.#executeJson(request,options,false,context);mergedJson=mergeJson(mergedJson,single.value);calls.push(single.call);
        } catch(error) {
          if(options.signal?.aborted||error instanceof DeadlineExceededError)throw error;
          // Codes 22/23 re-plan the request once on the other API version.
          const rerouted=runtimeV1Fallback(request,error);
          if(rerouted){const single=await this.#executeJson(rerouted,options,true,context);mergedJson=mergeJson(mergedJson,single.value);calls.push(single.call);continue;}
          // Code 4 on a combined request splits it once into per-selection requests sent with the same key;
          // a selection that still fails reports its own error (report.selectionErrors) while the others are kept.
          if(!request.fallbackSplit.length||!isSelectionCombinationError(error))throw error;
          const failures:Error[]=[];
          const splitContext={...context,...(error instanceof ApiError&&error.keyUsed!==undefined?{preferKey:error.keyUsed}:{})};
          for(const split of request.fallbackSplit){
            try{const single=await this.#executeJson(split,options,true,splitContext);mergedJson=mergeJson(mergedJson,single.value);calls.push(single.call);}
            catch(splitError){
              if(options.signal?.aborted||!(splitError instanceof ApiError))throw splitError;
              failures.push(splitError);for(const selection of split.selections)selectionErrors[selection]=splitError;
            }
          }
          if(failures.length===request.fallbackSplit.length)throw failures[0]!;
        }
      }
      // One failure entry per failed split request (its selections and its own error).
      const failures:SelectionFailure[]=[];
      for(const error of new Set(Object.values(selectionErrors))){
        const selections=Object.keys(selectionErrors).filter(name=>selectionErrors[name]===error);
        failures.push({selections,...(error instanceof ApiError&&error.code!==undefined?{code:error.code}:{}),message:error.message,error});
      }
      const report={mergedJson,calls,failures,...(Object.keys(selectionErrors).length?{selectionErrors}:{})};
      const mode=this.config.validation;
      Object.defineProperties(report,{
        deserialize:{value:<R>(decoder?:Decoder<R>):R=>{const cloned=structuredClone(report.mergedJson);return decoder?decoder(cloned):cloned as R;}},
        field:{value:(name:string):JsonValue|undefined=>isJsonObject(report.mergedJson)&&Object.hasOwn(report.mergedJson,name)?report.mergedJson[name]:undefined},
        decodeField:{value:<R>(name:string,decoder?:string|Decoder<R>):R=>{
          const value=isJsonObject(report.mergedJson)&&Object.hasOwn(report.mergedJson,name)?report.mergedJson[name]:undefined;
          if(value===undefined)throw new DecodeError(`selection field '${name}' is missing from the response`,{selection:name,jsonPath:`$.${name}`,expected:"present field",raw:report.mergedJson});
          if(typeof decoder==="string")return decodeModel<R>(decoder,structuredClone(value),{mode,selection:name});
          return decoder?decoder(structuredClone(value)):structuredClone(value) as R;
        }},
      });
      return report as ExecutionReport;
    });
  }
  async executePlanTextWithOptions(plan:RequestPlan,options:ExecutionOptions={}):Promise<TextExecutionReport> {
    if(plan.requests.length!==1)throw new ApiError(`text execution requires exactly one planned request, got ${plan.requests.length}`,{path:plan.requests[0]?.path??"",status:0});
    const context=this.#context(options);
    return this.#cancellable(options,context,async(options)=>{
      await this.#ensureDetected(options,context);
      const target=plan.requests[0]!;
      try{
        const {response,key}=await this.#attempts(target,options,true,context);
        return {body:response.body,calls:[makeCall(target,key,response.status,false)]};
      }catch(error){
        // The CSV/text path re-plans on the other API version after code 22/23 too.
        const rerouted=options.signal?.aborted?undefined:runtimeV1Fallback(target,error);
        if(!rerouted)throw error;
        const {response,key}=await this.#attempts(rerouted,options,true,context);
        return {body:response.body,calls:[makeCall(rerouted,key,response.status,true)]};
      }
    });
  }
  /** `deadlineMs` becomes an absolute deadline on the scheduler clock for the whole call. */
  #context(options:ExecutionOptions):CallContext {
    if(options.deadlineMs===undefined)return {};
    if(!Number.isSafeInteger(options.deadlineMs)||options.deadlineMs<0)throw new ExecutorError("deadlineMs must be a non-negative safe integer");
    return {deadline:this.#scheduler.now()+options.deadlineMs};
  }
  async #cancellable<R>(options:ExecutionOptions,context:CallContext,run:(effective:ExecutionOptions)=>Promise<R>):Promise<R> {
    // In-flight sends are aborted when the deadline passes in real time (waits are bounded on the scheduler clock).
    let timer:ReturnType<typeof setTimeout>|undefined,controller:AbortController|undefined;
    let effective=options;
    if(context.deadline!==undefined){
      controller=new AbortController();
      const remaining=Math.max(0,context.deadline-this.#scheduler.now());
      timer=setTimeout(()=>controller!.abort(new DeadlineExceededError(options.deadlineMs!)),remaining);
      effective={...options,signal:options.signal?anySignal([options.signal,controller.signal]):controller.signal};
    }
    try{return await run(effective);}
    catch(error){
      if(controller?.signal.aborted&&!options.signal?.aborted)throw error instanceof DeadlineExceededError?error:new DeadlineExceededError(options.deadlineMs!,error);
      if(options.signal?.aborted&&!(error instanceof CancelledError))throw new CancelledError(options.signal.reason);
      throw error;
    } finally {if(timer!==undefined)clearTimeout(timer);}
  }
  async #ensureDetected(options:ExecutionOptions,context:CallContext):Promise<void> {
    if(!this.config.detectKeyOwners||options.apiKey!==undefined)return;
    // Runs before the first request; keys whose detection failed are retried before later requests.
    if(this.#detecting===undefined&&this.#keys.some(record=>!record.detected)){
      const signal=options.signal;
      this.#detecting=this.detectKeyOwners({...(signal?{signal}:{}),...(context.deadline!==undefined?{deadlineMs:Math.max(0,context.deadline-this.#scheduler.now())}:{})},true).finally(()=>{this.#detecting=undefined;});
    }
    if(this.#detecting)await this.#detecting;
  }
  /** Cache identity of a key: its owner when known (keys of one owner share responses), else a fingerprint. */
  #identity(key:string):string { const owner=this.keyOwner(key); return owner!==undefined?`owner:${owner}`:`key:${fingerprint(key)}`; }
  /** The key the pool would use next for this request (no budget consumed), for cache lookups. */
  #peekKey(options:ExecutionOptions,context:CallContext):string {
    if(options.apiKey!==undefined)return options.apiKey;
    const now=this.#scheduler.now();
    if(context.preferKey!==undefined&&this.#keys.some(record=>record.key===context.preferKey&&!this.#disabled(record,now)))return context.preferKey;
    for(let offset=0;offset<this.#keys.length;offset++){const record=this.#keys[(this.#cursor+offset)%this.#keys.length]!;if(!this.#disabled(record,now))return record.key;}
    return this.#keys[this.#cursor%this.#keys.length]!.key;
  }
  async #executeJson(target:Target,options:ExecutionOptions,fallback:boolean,context:CallContext):Promise<Single> {
    const useCache=this.#cache!==undefined&&!options.noCache;
    if(useCache){
      const candidate=this.#peekKey(options,context);
      const hit=await this.#cache!.get(cacheKeyFor(target,this.#identity(candidate)));
      if(hit&&hit.expiresAt>this.#scheduler.now()){
        const call=makeCall(target,candidate,200,fallback);call.cached=true;
        return {value:structuredClone(hit.value),call};
      }
    }
    const {response,key,value}=await this.#attempts(target,options,false,context);
    // Stored under the identity of the key that actually sent the request.
    if(useCache){const ttl=target.cacheTtlMs??this.#cacheDefaultTtlMs;if(ttl>0)await this.#cache!.set(cacheKeyFor(target,this.#identity(key)),{value:structuredClone(value!),expiresAt:this.#scheduler.now()+ttl},ttl);}
    return {value:value!,call:makeCall(target,key,response.status,fallback)};
  }
  #event(target:Target,key:string,attempt:number,extra:Partial<RequestEvent>={}):RequestEvent {
    const base=target.apiVersion==="v2"?this.config.baseUrlV2:this.config.baseUrlV1;
    let url:string;try{url=buildUrl(base,target.path,target.query).toString();}catch{url=target.path;}
    return {operation:describe(target),method:target.method,apiVersion:target.apiVersion,url,attempt,keyHint:keyHint(key)!,...extra};
  }
  /** Sleep on the scheduler, refusing waits that would end past the call's deadline. */
  async #sleep(ms:number,options:ExecutionOptions,context:CallContext):Promise<void> {
    if(context.deadline!==undefined&&this.#scheduler.now()+ms>context.deadline)throw new DeadlineExceededError(options.deadlineMs!);
    await this.#scheduler.sleep(ms,options.signal);
  }
  #hook<K extends keyof ClientHooks>(name:K,event:Parameters<NonNullable<ClientHooks[K]>>[0]):void {
    const hook=this.config.hooks?.[name] as ((event:unknown)=>void)|undefined;
    if(!hook)return;
    try{hook(event);}catch{/* hooks never break requests */}
  }
  #backoff(retry:number):number {
    const exponential=Math.min(this.config.retryMaxDelayMs,this.config.networkRetryBackoffMs*2**Math.max(0,retry-1));
    return this.config.jitter==="none"?exponential:Math.floor(this.#random()*exponential);
  }
  #classify(error:ApiError):TornErrorAction {
    const transientStatus=defaultRetryPolicy.httpRetryStatuses.includes(error.status);
    if(error instanceof HttpError||error.code===undefined)return transientStatus?"retry_backoff":"fail";
    const action=tornErrorCodeInfo(error.code)?.action??"fail";
    return action==="fail"&&transientStatus?"retry_backoff":action;
  }
  async #attempts(target:Target,options:ExecutionOptions,text:boolean,context:CallContext={}):Promise<Attempt> {
    const count=options.maxAttempts??this.config.maxAttempts;
    if(!Number.isSafeInteger(count)||count<0)throw new ExecutorError("maxAttempts must be a non-negative safe integer");
    if(options.requestTimeoutMs!==undefined&&(!Number.isSafeInteger(options.requestTimeoutMs)||options.requestTimeoutMs<0))throw new ExecutorError("requestTimeoutMs must be a non-negative safe integer");
    this.#checkAccess(target,options);
    const maxAttempts=Math.max(1,count);
    const skipKeys=new Set<string>();
    // `maxAttempts` counts sends on the same key (backoff/HTTP/network retries), per key: a key
    // rotation (rotate_key, or code 5 moving to another key) starts the new key's own count, and rotations are bounded
    // by the pool instead.
    const sendsPerKey=new Map<string,number>();
    let sends=0,retries=0,last:Error|undefined;
    const rateLimitedKeys=new Set<string>();
    const errorCodeOf=(error:Error):number|undefined=>error instanceof ApiError||error instanceof NoUsableKeysError?error.code:undefined;
    const fail=(error:Error,key:string|undefined):never=>{
      const code=errorCodeOf(error);
      this.#hook("onError",{...this.#event(target,key??"",Math.max(1,sends)),error,...(code!==undefined?{errorCode:code}:{})});
      throw error;
    };
    while(true) {
      (options.signal)?.throwIfAborted();
      let sent;
      try{sent=await this.#send(target,options,skipKeys,last,sends+1,context);}
      catch(error){
        // A request that cannot be sent at all (no usable key) still reaches onError.
        if(error instanceof NoUsableKeysError||(error instanceof ExecutorError&&!(error instanceof ApiError)))fail(error,undefined);
        throw error;
      }
      const {key,response:result,started}=sent;
      sends++;
      sendsPerKey.set(key,(sendsPerKey.get(key)??0)+1);
      const now=this.#scheduler.now();
      const retryOrThrow=async(error:Error,delayMs:number,reason:string,code?:number,rotation=false)=>{
        last=error;
        if(!rotation&&sendsPerKey.get(key)!>=maxAttempts)fail(error,key);
        this.#hook("onRetry",{...this.#event(target,key,sends),delayMs,reason,...(code!==undefined?{code,errorCode:code}:{})});
        if(delayMs>0)await this.#sleep(delayMs,options,context);
      };
      if(result instanceof TransportError) {await retryOrThrow(result,this.#backoff(++retries),"network");continue;}
      const response=result;
      let value:JsonValue|undefined,error:ApiError|undefined;
      if(text) {
        if(response.status>=400){
          let json:JsonValue|undefined;try{json=parseLosslessJson(response.body);}catch{/* non-JSON error body */}
          error=(json!==undefined?parseApiError(target,response,json,key):undefined)??httpStatusError(target,response,key);
        } else if(response.body.trimStart().startsWith("{")){
          // A CSV endpoint answers errors with the JSON envelope (`{"error":{...}}`) and status 200.
          let json:JsonValue|undefined;try{json=parseLosslessJson(response.body);}catch{/* CSV that happens to start with "{" */}
          if(json!==undefined)error=parseApiError(target,response,json,key);
        }
      } else {
        try{value=parseLosslessJson(response.body);}
        catch{
          if(response.status>=400)error=httpStatusError(target,response,key);
          else {
            // A non-JSON 2xx body keeps the raw body on the error (`rawBody`), plus a redacted excerpt.
            this.#hook("onResponse",this.#event(target,key,sends,{status:response.status,durationMs:now-started}));
            throw new DecodeError(`failed to parse JSON response for path '${target.path}' (status ${response.status})`,{operation:describe(target),jsonPath:"$",expected:"JSON document",excerpt:sanitizeErrorMessage(Array.from(response.body).slice(0,120).join("")),rawText:response.body});
          }
        }
        if(value!==undefined)error=parseApiError(target,response,value,key);
      }
      this.#hook("onResponse",this.#event(target,key,sends,{status:response.status,durationMs:now-started,...(error?.code!==undefined?{errorCode:error.code}:{})}));
      if(!error)return {response,key,...(value!==undefined?{value}:{})};
      const action=this.#classify(error),record=this.#keys.find(r=>r.key===key);
      switch(action){
        case "retry_backoff":{
          const after=retryAfterMs(response,now);
          await retryOrThrow(error,after!==undefined?Math.min(after,this.config.retryAfterCapMs):this.#backoff(++retries),`code ${error.code??`HTTP ${error.status}`}`,error.code);
          continue;
        }
        case "rotate_key":{
          // Immediate retry with the next healthy key; no backoff.
          const policy=error.info?.disableKey??"none";
          if(record&&policy!=="none")record.disabled={reason:error.info?.name??`code ${error.code}`,...(error.code!==undefined?{code:error.code}:{}),until:policy==="until_utc_midnight"?nextUtcMidnight(now):Number.POSITIVE_INFINITY,error};
          else skipKeys.add(key);
          if(options.apiKey!==undefined||!this.#usableKeys(skipKeys,now).length){
            fail(options.apiKey===undefined&&policy!=="none"?new NoUsableKeysError(error):error,key);
          }
          await retryOrThrow(error,0,`rotate key (code ${error.code})`,error.code,true);
          continue;
        }
        case "wait_rate_window":{
          // The key waits for its window; another key with budget is used immediately.
          // A Retry-After on the code-5 response extends the wait (capped).
          const after=retryAfterMs(response,now);
          if(record)record.rateLimitedUntil=Math.max(record.rateLimitedUntil??0,this.rateLimiter.rateLimitedUntil(key,now),after!==undefined?now+Math.min(after,this.config.retryAfterCapMs):0);
          // Moving to another key is a free rotation, once per key per request; waiting on the same key is a counted retry.
          rateLimitedKeys.add(key);
          const rotation=options.apiKey===undefined&&this.#usableKeys(new Set([...skipKeys,...rateLimitedKeys]),now).length>0;
          await retryOrThrow(error,0,"rate limited (code 5)",error.code,rotation);
          continue;
        }
        default:
          fail(error,key);
      }
    }
  }
  #checkAccess(target:Target,options:ExecutionOptions):void {
    if(!this.config.checkAccess||!target.access)return;
    const keys=options.apiKey!==undefined?[options.apiKey]:this.#keys.map(r=>r.key);
    const levels=keys.map(key=>this.config.keyAccess[key]);
    // Unknown levels never block; only fail when every key's level is known and insufficient.
    if(levels.some(level=>level===undefined||accessLevelSatisfies(level,target.access!)))return;
    const best=levels.reduce((a,b)=>accessLevelSatisfies(a!,b!)?a:b)!;
    throw new AccessLevelError(describe(target),target.access,best);
  }
  #usableKeys(skip:Set<string>,now:number):KeyRecord[] { return this.#keys.filter(record=>!skip.has(record.key)&&!this.#disabled(record,now)); }
  async #send(target:Target,options:ExecutionOptions,skipKeys:Set<string>,last:Error|undefined,attempt:number,context:CallContext):Promise<{key:string;started:number;response:TransportResponse|TransportError}> {
    const signal=options.signal;
    while(true){
      signal?.throwIfAborted();
      const release=await this.#semaphore.acquire(signal),now=this.#scheduler.now();
      const slot=this.#acquireSlot(now,skipKeys,options.apiKey,target,context.preferKey);
      // The no-usable-keys error carries the last API error, also when every key was disabled by earlier requests.
      if("error" in slot){release();throw slot.error??new NoUsableKeysError(last instanceof ApiError?last:this.#keys.map(record=>record.disabled?.error).filter((e):e is ApiError=>e!==undefined).at(-1));}
      if("waitMs" in slot){release();this.#record("wait",now);await this.#sleep(slot.waitMs,options,context);continue;}
      const {key}=slot;this.#record("call",now);
      this.#hook("onRequest",this.#event(target,key,attempt));
      // An in-flight send never outlives the deadline.
      const remaining=context.deadline!==undefined?Math.max(1,context.deadline-now):undefined;
      const timeoutMs=remaining!==undefined?Math.min(remaining,options.requestTimeoutMs??this.config.timeoutMs):options.requestTimeoutMs;
      try {
        const request={baseUrl:target.apiVersion==="v2"?this.config.baseUrlV2:this.config.baseUrlV1,path:target.path,method:target.method,query:{...target.query},apiKey:key,apiVersion:target.apiVersion,timeoutMs,signal,...(this.config.httpStatusCodes&&target.apiVersion==="v2"?{headers:{"X-Http-Status-Codes":"true"}}:{})};
        const safe=()=>({...request,apiKey:keyHint(key)});
        Object.defineProperty(request,"toJSON",{value:safe});
        Object.defineProperty(request,INSPECT,{value:safe});
        const response=await this.transport.execute(request);
        return {key,started:now,response};
      } catch(error) {
        if(signal?.aborted)throw signal.reason;
        if(context.deadline!==undefined&&remaining!==undefined&&timeoutMs===remaining&&this.#scheduler.now()>=context.deadline)throw new DeadlineExceededError(options.deadlineMs!,error);
        return {key,started:now,response:error instanceof TransportError?error:new TransportError(sanitizeErrorMessage(error instanceof Error?error.message:String(error)))};
      } finally {release();}
    }
  }
  /** Pick the next healthy key with budget (round-robin), or how long to wait, or why nothing can be sent. */
  #acquireSlot(now:number,skipKeys:Set<string>,override:string|undefined,target:Target,preferKey?:string):{key:string}|{waitMs:number}|{error:Error|null} {
    let candidates:KeyRecord[];
    if(override!==undefined)candidates=[this.#keys.find(r=>r.key===override)??{key:override}];
    else {
      candidates=this.#usableKeys(skipKeys,now);
      if(this.config.checkAccess&&target.access){
        const allowed=candidates.filter(r=>{const level=this.config.keyAccess[r.key];return level===undefined||accessLevelSatisfies(level,target.access!);});
        if(allowed.length)candidates=allowed;
      }
      if(!candidates.length)return {error:null};
      // Split requests stay on the key that sent the combined request while it is usable.
      const preferred=preferKey!==undefined?candidates.find(record=>record.key===preferKey):undefined;
      if(preferred)candidates=[preferred,...candidates.filter(record=>record!==preferred)];
    }
    let wait=Number.POSITIVE_INFINITY;
    for(let offset=0;offset<candidates.length;offset++){
      const index=(preferKey!==undefined&&candidates[0]?.key===preferKey?offset:(this.#cursor+offset))%candidates.length,record=candidates[index]!;
      const limited=(record.rateLimitedUntil??0)-now;
      if(limited>0){wait=Math.min(wait,limited);continue;}
      const acquired=this.rateLimiter.tryAcquire(record.key,now);
      if(acquired.acquired){if(override===undefined)this.#cursor=(this.#keys.indexOf(record)+1)%this.#keys.length;return {key:record.key};}
      wait=Math.min(wait,acquired.waitMs);
    }
    return {waitMs:Number.isFinite(wait)?Math.max(1,wait):this.rateLimiter.windowMs};
  }
  #record(kind:"call"|"wait",nowMs:number):void {
    const minute=Math.floor(nowMs/60_000);
    if(this.#metricsMinute!==minute){this.flushMetrics();this.#metricsMinute=minute;this.#ipCalls=0;this.#ipWaits=0;}
    if(kind==="call")this.#ipCalls++;else this.#ipWaits++;
  }
  flushMetrics():void {
    if(this.#metricsMinute===undefined)return;
    this.#onIpUsage?.({minuteIndex:this.#metricsMinute,calls:this.#ipCalls,waits:this.#ipWaits,limit:this.rateLimiter.config.perIpPerMinute});
  }
  toJSON():object{return {apiKeyCount:this.#keys.length,keyStates:this.keyStates(),config:redactedConfig(this.config),rateLimiter:this.rateLimiter.toJSON()};}
  [INSPECT]():object{return this.toJSON();}
  toString():string{return `RequestExecutor(${this.#keys.length} key(s))`;}
}

/** Non-reversible FNV-1a fingerprint of a key. */
function fingerprint(keyMaterial:string):string {
  let hash=0xcbf29ce484222325n;
  for(const char of keyMaterial){hash^=BigInt(char.codePointAt(0)!);hash=(hash*0x100000001b3n)&0xffffffffffffffffn;}
  return hash.toString(16);
}
/** Cache identity: request URL plus the sending key's owner (`owner:<id>`) or fingerprint (`key:<hash>`); never a key. */
function cacheKeyFor(target:Target,identity:string):string {
  const query=Object.entries(target.query).sort(([a],[b])=>a<b?-1:a>b?1:0).map(([k,v])=>`${k}=${v}`).join("&");
  return `${target.apiVersion} ${target.path}?${query} #${identity}`;
}
/** AbortSignal.any with a fallback for runtimes without it. */
function anySignal(signals:AbortSignal[]):AbortSignal {
  const native=(AbortSignal as unknown as {any?:(s:AbortSignal[])=>AbortSignal}).any;
  if(native)return native(signals);
  const controller=new AbortController();
  for(const signal of signals){if(signal.aborted){controller.abort(signal.reason);break;}signal.addEventListener("abort",()=>controller.abort(signal.reason),{once:true});}
  return controller.signal;
}
function makeCall(target:Target,key:string,status:number,fallback:boolean):ExecutedCall {
  const {fallbackSplit:_,access:_access,cacheTtlMs:_ttl,...base}=target as PlannedRequest;
  const call={...base,query:{...target.query},selections:[...target.selections],keyUsed:key,keyHint:keyHint(key)!,status,fallback};
  Object.defineProperty(call,"keyUsed",{value:key,enumerable:false});
  const safe=()=>({...call,keyHint:keyHint(key)});
  Object.defineProperty(call,"toJSON",{value:safe});Object.defineProperty(call,INSPECT,{value:safe});
  return call as unknown as ExecutedCall;
}
function extractTornError(json:JsonValue):{code?:number;message:string}|undefined {
  if(!isJsonObject(json)||!isJsonObject(json.error)||typeof json.error.error!=="string"||!json.error.error.trim())return;
  if(json.error.code!==undefined&&json.error.code!==null&&(typeof json.error.code!=="number"||!Number.isInteger(json.error.code)))return;
  return {message:json.error.error.trim(),...(typeof json.error.code==="number"?{code:json.error.code}:{})};
}
function parseApiError(target:Target,response:TransportResponse,json:JsonValue,key:string):ApiError|undefined {
  const envelope=extractTornError(json);
  const common={path:target.path,status:response.status,keyUsed:key,operation:describe(target)};
  if(response.status>=400)return envelope?new ApiError(envelope.message,{...common,code:envelope.code}):new HttpError("HTTP error response",common);
  if(isJsonObject(json)&&Object.keys(json).length===1&&Object.hasOwn(json,"error")&&envelope)return new ApiError(envelope.message,{...common,code:envelope.code});
}
function httpStatusError(target:Target,response:TransportResponse,key:string):ApiError {
  const text=response.body.trim(),snippet=Array.from(text).slice(0,160).join("");
  return new HttpError(text?`HTTP error response: ${sanitizeErrorMessage(snippet)}${Array.from(text).length>160?"...":""}`:"HTTP error response",{path:target.path,status:response.status,keyUsed:key,operation:describe(target)});
}
/**
 * Whether a combined request should be split into single selections: Torn code 4 ("wrong fields") on a combined request.
 * Classification is by code only.
 */
export function isSelectionCombinationError(error:unknown):boolean{return error instanceof ApiError&&!(error instanceof HttpError)&&error.code===4;}
/**
 * Re-plan a request on the other API version after code 22 (only in v1) or 23 (only in v2).
 * Returns undefined when the error is not a version error or the resource has no route on the other version.
 */
export function runtimeV1Fallback(request:PlannedRequest|SplitRequest,error:unknown):PlannedRequest|undefined {
  if(!(error instanceof ApiError)||(error.code!==22&&error.code!==23))return;
  // Exact path operations (`/user/{id}/bounties`) carry their selection and id in the path, not the query.
  const segments=request.path.split("/").filter(Boolean);
  const pathSelection=request.apiVersion==="v2"&&segments.length>=2&&!/^\d+$/.test(segments.at(-1)!)?[segments.at(-1)!]:[];
  const selections=request.selections.length?request.selections:(request.query.selections?.split(",").filter(Boolean)??pathSelection);
  if(error.code===22&&request.apiVersion==="v2"){
    const segment=segments.length===3||(segments.length===2&&/^\d+$/.test(segments[1]!))?segments[1]:undefined;
    const id=request.query.id??(segment&&/^[\d,]+$/.test(segment)?segment:undefined);
    const path=new V1Catalog().buildGenericPath(request.resource,id,true);if(!path||!selections.length)return;
    const query:Record<string,string>=Object.fromEntries(Object.entries(request.query).filter(([name])=>!V2_ONLY_PARAMETERS.has(name)));
    query.selections=selections.join(",");
    const {access:_a,operation:_o,cacheTtlMs:_c,...rest}=request as PlannedRequest;
    return {...rest,path,query,selections,apiVersion:"v1",strategy:"version-fallback",fallbackSplit:[]};
  }
  if(error.code===23&&request.apiVersion==="v1"){
    const segments=request.path.split("/").filter(Boolean);const id=segments[1];
    const query:Record<string,string>={...request.query,selections:selections.join(",")};
    if(id)query.id=id;
    const {access:_a,operation:_o,cacheTtlMs:_c,...rest}=request as PlannedRequest;
    return {...rest,path:`/${request.resource}`,query,selections,apiVersion:"v2",strategy:"version-fallback",fallbackSplit:[]};
  }
}
/** v2 query parameters that Torn's v1 API does not understand; everything else (including `comment`) is forwarded on a reroute. */
const V2_ONLY_PARAMETERS=new Set(["id","legacy","cursor"]);
/** Object members merge recursively; later arrays/scalars replace earlier values. */
export function mergeJson(target:JsonValue,incoming:JsonValue):JsonValue {
  if(isJsonObject(target)&&isJsonObject(incoming)){
    for(const [key,value] of Object.entries(incoming)){
      const next=Object.hasOwn(target,key)?mergeJson(target[key]!,value):structuredClone(value);
      Object.defineProperty(target,key,{value:next,enumerable:true,configurable:true,writable:true});
    }
    return target;
  }
  return structuredClone(incoming);
}
