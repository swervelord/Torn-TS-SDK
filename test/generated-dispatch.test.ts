import { operationAccessLevels } from '../src/generated/access-levels.ts';
import { operationCacheTtlMs } from '../src/generated/cache-policy.ts';
import { describe,expect,test } from 'bun:test';
import { OpenApi } from '../src/generated/operations.ts';
import { operationDefinitions, operationIds, componentSchemaNames } from '../src/generated/operation-data.ts';
import { schemas } from '../src/generated/schema-data.ts';
import { validateModel } from '../src/generated/runtime.ts';
import type { TornClient } from '../src/client.ts';
import type { ExecutionOptions, RequestPlan, JsonValue } from '../src/types.ts';
import type { HttpTransport } from '../src/transport.ts';
import { sampleSchema } from '../tools/schema-samples.ts';
interface Parameter {name:string;in:string;required?:boolean;schema?:import('../src/schema.ts').Schema;$ref?:string}
interface Operation {operationId:string;parameters?:Parameter[]}
interface Spec {components:{parameters:Record<string,Parameter>};paths:Record<string,{parameters?:Parameter[];get:Operation}>}
const spec=await Bun.file(import.meta.dir+'/../spec/torn-openapi-current.json').json() as Spec;
const exactOperations=new Map(Object.entries(spec.paths).map(([path,item])=>[item.get.operationId,{path,item}]));
const scalar=(v:JsonValue):string=>Array.isArray(v)?v.map(scalar).join(','):String(v);
const encode=(v:string):string=>encodeURIComponent(v).replace(/%2C/gi,',').replace(/[!'()*]/g,c=>'%'+c.charCodeAt(0).toString(16).toUpperCase());

describe('every generated operation executes against its exact spec endpoint',()=>{
 for(const id of operationIds)test(id,async()=>{
  const {path,item}=exactOperations.get(id)!;
  const params:Record<string,JsonValue>={};const parameterList:Parameter[]=[];
  for(let p of [...item.parameters??[],...item.get.parameters??[]]){
   if(p.$ref)p=spec.components.parameters[p.$ref.split('/').at(-1)!]!;
   if(p.name==='key')continue;
   const previous=parameterList.findIndex(x=>x.name===p.name&&x.in===p.in);if(previous>=0)parameterList[previous]=p;else parameterList.push(p);
  }
  for(const p of parameterList)params[p.name]=sampleSchema(p.schema??{},schemas,{nonemptyArrays:true,constraints:true});
  let expectedPath=path;const expectedQuery:Record<string,string>={};
  for(const p of parameterList){const value=scalar(params[p.name]!);if(p.in==='path')expectedPath=expectedPath.replaceAll('{'+p.name+'}',encode(value));else if(p.in==='query')expectedQuery[p.name]=value;}
  const sentinel=new Error('transport sentinel '+id);let observedPlan:RequestPlan|undefined,observedOptions:ExecutionOptions|undefined,observedChannel:string|undefined;
  const client={executePlan:async(plan:RequestPlan,options?:ExecutionOptions)=>{observedPlan=plan;observedOptions=options;observedChannel='json';throw sentinel;},executePlanText:async(plan:RequestPlan,options?:ExecutionOptions)=>{observedPlan=plan;observedOptions=options;observedChannel='text';throw sentinel;}} as unknown as TornClient<HttpTransport>;
  const api=new OpenApi(client),definition=operationDefinitions[id]!;
  const options={maxAttempts:2,requestTimeoutMs:1000,routeId:'test-route',signal:new AbortController().signal};
  for(const alias of [definition.camel]){
   const method=Reflect.get(api,alias) as (params:object,options:ExecutionOptions)=>Promise<unknown>;
   await expect(method.call(api,params,options)).rejects.toBe(sentinel);
   expect(observedPlan).toEqual({resource:path.slice(1).split('/')[0]!,requests:[{resource:path.slice(1).split('/')[0]!,path:expectedPath,method:'GET',query:expectedQuery,selections:[],strategy:'direct-endpoint',fallbackSplit:[],apiVersion:'v2',operation:id,...(operationAccessLevels[id]?{access:operationAccessLevels[id]}:{}),...(operationCacheTtlMs[id]!==undefined?{cacheTtlMs:operationCacheTtlMs[id]}:{})}]});
   expect(observedOptions).toBe(options);expect(observedChannel).toBe(definition.text?'text':'json');
   expect(observedPlan!.requests[0]!.query).not.toHaveProperty('key');
  }
 });
});

describe('every component schema has a representative decodable value',()=>{
 for(const name of componentSchemaNames)test(name,()=>{
  const value=sampleSchema(schemas[name]!,schemas);
  expect(validateModel(name,value)).toEqual([]);
 });
});
