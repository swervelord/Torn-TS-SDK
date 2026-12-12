import { DEFAULT_USER_AGENT } from "./config.ts";
import { TimeoutError, TransportError } from "./errors.ts";
import { sanitizeErrorMessage } from "./redact.ts";
import type { ApiVersion, HttpMethod } from "./types.ts";

export { sanitizeErrorMessage } from "./redact.ts";
export interface TransportRequest {
  baseUrl:string;path:string;method:HttpMethod;query:Record<string,string>;
  /** Sent as `Authorization: ApiKey <key>` on v2 and v1 alike; never in the URL. */
  apiKey:string;apiVersion?:ApiVersion;timeoutMs?:number;signal?:AbortSignal;
  /** Extra request headers set by the SDK (for example `X-Http-Status-Codes` on v2). Custom transports should send them. */
  headers?:Record<string,string>;
}
export interface TransportResponse {
  status:number;body:string;
  /** Response headers with lower-cased names (used for `Retry-After`). */
  headers?:Record<string,string>;
}
export interface HttpTransport {execute(request:TransportRequest):Promise<TransportResponse>}
/** Minimal `fetch` signature so any WHATWG-compatible implementation (undici, node-fetch, a test double) can be injected. */
export type FetchLike = (input: URL | string, init: RequestInit & Record<string, unknown>) => Promise<Response>;
export interface FetchTransportOptions {
  timeoutMs?: number;
  userAgent?: string;
  /** Custom fetch (default: `globalThis.fetch`), for example a test double or an instrumented fetch. */
  fetch?: FetchLike;
}
/**
 * Builds the request URL. No key ever travels in a URL, so a `key` query entry is dropped (keys are sent only
 * in the Authorization header).
 */
export function buildUrl(baseUrl:string,path:string,query:Record<string,string>):URL {
  let url:URL;
  try { url=new URL(`${baseUrl.replace(/\/+$/,"")}${path.startsWith("/")?path:`/${path}`}`); }
  catch { throw new TransportError("invalid URL built from configured base and request path",{path}); }
  for(const [key,value] of Object.entries(query).sort(([a],[b])=>a.localeCompare(b))) if(key!=="key")url.searchParams.append(key,value);
  return url;
}
/**
 * Portable `fetch` transport for Node >= 20, Bun, Deno, browsers and workers. The SDK has no proxy
 * support: Torn does not allow API traffic to be routed through proxies.
 * Browsers ignore the `User-Agent` header (it is a forbidden header there).
 */
export class FetchTransport implements HttpTransport {
  #fetch?:FetchLike;
  readonly timeoutMs:number;
  readonly userAgent:string;
  constructor(timeoutMs?:number,userAgent?:string);
  constructor(options:FetchTransportOptions);
  constructor(timeoutOrOptions:number|FetchTransportOptions=30_000,userAgent=DEFAULT_USER_AGENT) {
    const options:FetchTransportOptions=typeof timeoutOrOptions==="object"?timeoutOrOptions:{timeoutMs:timeoutOrOptions,userAgent};
    this.timeoutMs=options.timeoutMs??30_000;this.userAgent=options.userAgent??DEFAULT_USER_AGENT;this.#fetch=options.fetch;
  }
  async execute(request:TransportRequest):Promise<TransportResponse> {
    request.signal?.throwIfAborted();
    // Header authentication for v2 and v1 (Torn v1 accepts it, verified 2026-10-31).
    const url=buildUrl(request.baseUrl,request.path,request.query);
    const headers:Record<string,string>={...request.headers,"User-Agent":this.userAgent,Authorization:`ApiKey ${request.apiKey}`};
    const timeoutMs=request.timeoutMs??this.timeoutMs;
    const controller=new AbortController();
    let timedOut=false;
    const onAbort=()=>controller.abort(request.signal?.reason);
    request.signal?.addEventListener("abort",onAbort,{once:true});
    const timer=setTimeout(()=>{timedOut=true;controller.abort();},timeoutMs);
    try {
      const fetcher:FetchLike=this.#fetch??((input,init)=>globalThis.fetch(input,init));
      const response=await fetcher(url,{method:request.method,headers,signal:controller.signal});
      const responseHeaders:Record<string,string>={};
      response.headers.forEach((value,name)=>{responseHeaders[name.toLowerCase()]=value;});
      return {status:response.status,body:await response.text(),headers:responseHeaders};
    } catch(error) {
      if(request.signal?.aborted) throw request.signal.reason;
      if(timedOut)throw new TimeoutError(`HTTP request timed out after ${timeoutMs} ms`);
      throw new TransportError(sanitizeErrorMessage(error instanceof Error?error.message:String(error)),{},{cause:error instanceof Error?new Error(sanitizeErrorMessage(error.message)):undefined});
    } finally {clearTimeout(timer);request.signal?.removeEventListener("abort",onAbort);}
  }
  toJSON():object{return {timeoutMs:this.timeoutMs,userAgent:this.userAgent,customFetch:!!this.#fetch};}
  [Symbol.for("nodejs.util.inspect.custom")]():object{return this.toJSON();}
}
