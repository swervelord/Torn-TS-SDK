import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import type { Schema } from '../src/schema.ts';
import type { JsonObject, JsonValue } from '../src/types.ts';
import { generateCapabilities, equivalentJson } from './refresh.ts';
interface Parameter { name: string; in: string; required?: boolean; schema?: Schema; $ref?: string }
interface Operation { operationId: string; summary?: string; description?: string; parameters?: Parameter[]; responses: Record<string,{content:Record<string,{schema?:Schema}>}>; 'x-stability'?: string }
interface Spec { info:{version:string}; components:{schemas:Record<string,Schema>;parameters:Record<string,Parameter>};paths:Record<string,{parameters?:Parameter[];get:Operation}> }
const root = resolve(import.meta.dir, '..');
const spec = await Bun.file(resolve(root,'spec/torn-openapi-current.json')).json() as Spec;
const metadata = await Bun.file(resolve(root,'spec/metadata.json')).json() as {sha256:string;current_version:string};
const currentBytes = await Bun.file(resolve(root,'spec/torn-openapi-current.json')).bytes();
const actualHash = new Bun.CryptoHasher('sha256').update(currentBytes).digest('hex');
// Git's Windows checkout can normalize JSON line endings. Hash the canonical committed LF form too.
const canonicalHash = new Bun.CryptoHasher('sha256').update(new TextDecoder().decode(currentBytes).replace(/\r\n/g,'\n')).digest('hex');
if (![actualHash,canonicalHash].includes(metadata.sha256.toLowerCase())) throw new Error('Pinned specification provenance hash mismatch');
if (spec.info.version !== metadata.current_version) throw new Error('Pinned specification version mismatch');
const overrides = await Bun.file(resolve(root,'spec/capability-overrides.json')).json() as JsonObject;
const capabilities = generateCapabilities(spec as unknown as JsonObject, overrides);
if(Bun.argv.includes('--check')){ if(!equivalentJson(await Bun.file(resolve(root,'spec/capabilities.json')).json() as JsonValue,capabilities)) throw new Error('Planner capabilities are stale'); } else { await Bun.write(resolve(root,'spec/capabilities.json'),JSON.stringify(capabilities,null,4)+'\n'); }
// Spec defects proven by the live sweep are applied on top of the pinned document.
interface SpecOverride { schema:string; within?:string; property:string; change:'optional'|'nullable'|'wire_name'|'type'; wire_name?:string; schema_override?:Schema; evidence?:string; since?:string }
const sharedOverrides = (await Bun.file(resolve(root,'spec/shared/spec-overrides.json')).json() as {overrides:SpecOverride[]}).overrides;
const accessLevels = await Bun.file(resolve(root,'spec/shared/access-levels.json')).json() as {spec_version:string;order:string[];operations:Record<string,{path:string;access:string}>};
const errorCodes = await Bun.file(resolve(root,'spec/shared/error-codes.json')).json() as {spec_version:string;retry:Record<string,unknown>;codes:{code:number;schema:string;name:string;snake:string;message:string;category:string;action:string;disable_key:string;retryable:boolean}[]};
function applySpecOverrides(input:Spec):Spec {
 const copy=structuredClone(input);
 for(const o of sharedOverrides){
  const named=copy.components.schemas[o.schema];
  if(!named)throw new Error(`spec-overrides.json: unknown schema ${o.schema}`);
  let root:Schema=named;
  // within: the property lives on an inline object at the dot-separated path root.properties[...] (an array descends into its items).
  if(o.within!==undefined)for(const step of o.within.split('.')){let inner=root.properties?.[step];if(inner?.type==='array')inner=inner.items as Schema|undefined;if(!inner||inner.$ref)throw new Error(`spec-overrides.json: ${o.schema}.${o.within} is not an inline object path`);root=inner;}
  // The property may be declared on the schema itself or on one of its inline allOf branches
  // (e.g. UserPropertyDetailsExtendedWithRent = allOf[$ref, {required:[status,...]}]).
  const nodes=[root,...(root.allOf??[]).filter(branch=>!branch.$ref)];
  const target=nodes.find(node=>o.change==='optional'?node.required?.includes(o.property):node.properties?.[o.property])??root;
  if(o.change==='optional'){
   if(!target.required?.includes(o.property))throw new Error(`spec-overrides.json: ${o.schema}.${o.property} is no longer required upstream; drop the override`);
   target.required=target.required.filter(name=>name!==o.property);
   target['x-sdk-relaxed-required']=[...(target['x-sdk-relaxed-required'] as string[]|undefined)??[],o.property];
  } else if(o.change==='nullable'){
   const property=target.properties?.[o.property];
   if(!property)throw new Error(`spec-overrides.json: unknown property ${o.schema}.${o.property}`);
   target.properties![o.property]={...property,nullable:true,'x-sdk-relaxed-nullable':true};
  } else if(o.change==='wire_name'){
   // wire_name: Torn sends the property under another name. Decoding accepts both names, the decoded model exposes
   // both (the spec name as a non-enumerable alias) and serialization emits the wire name.
   const property=target.properties?.[o.property];
   if(!property)throw new Error(`spec-overrides.json: unknown property ${o.schema}.${o.property}`);
   if(!o.wire_name||target.properties![o.wire_name])throw new Error(`spec-overrides.json: invalid wire_name for ${o.schema}.${o.property}`);
   target.properties![o.wire_name]=structuredClone(property);
   target['x-sdk-wire-names']={...(target['x-sdk-wire-names'] as Record<string,string>|undefined),[o.property]:o.wire_name};
  } else if(o.change==='type'){
   // type: the property's schema is replaced by schema_override (applies in tolerant and strict mode).
   const property=target.properties?.[o.property];
   if(!property)throw new Error(`spec-overrides.json: unknown property ${o.schema}.${o.property}`);
   if(!o.schema_override||typeof o.schema_override!=='object')throw new Error(`spec-overrides.json: ${o.schema}.${o.property} needs schema_override`);
   target.properties![o.property]={...(property.description?{description:property.description}:{}),...structuredClone(o.schema_override),'x-sdk-type-override':true};
  } else throw new Error(`spec-overrides.json: unsupported change '${(o as {change:string}).change}'`);
 }
 return copy;
}
const generatedHeader = (source:string) => '// Generated by bun run tools/generate.ts from '+source+'. Do not edit.\n';
// TSDoc from the spec's descriptions (HTML line breaks flattened, comment terminators escaped).
const cleanDoc = (text:string) => text.replace(/<br\s*\/?>/gi,' ').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').replace(/\*\//g,'*\\/').trim();
function generateSources(spec:Spec):Record<string,string> {
const q = JSON.stringify;
const pascal = (s:string) => s.split(/[^A-Za-z0-9]+/).map(x=>x.charAt(0).toUpperCase()+x.slice(1)).join('');
const snake = (s:string) => s.replace(/([A-Z]+)([A-Z][a-z])/g,'$1_$2').replace(/([a-z\d])([A-Z])/g,'$1_$2').replace(/-/g,'_').toLowerCase();
const camel = (s:string) => { const p=pascal(snake(s));return p.charAt(0).toLowerCase()+p.slice(1); };
const clean = cleanDoc;
const doc = (text?:unknown) => typeof text==='string'&&clean(text)?`/** ${clean(text)} */ `:'';
// Enums are open. Known literals keep autocompletion; unknown upstream values still type-check.
const openEnum = (values:unknown[]) => values.some(v=>typeof v==='string')?' | (string & {})':values.some(v=>typeof v==='number')?' | (number & {})':'';
function type(s:Schema):string {
 let result:string;
 if (s.$ref) result = pascal(s.$ref.split('/').at(-1)!);
 else if (s.const !== undefined) result=q(s.const);
 else if(s.enum) result=s.enum.length?s.enum.map(x=>q(x)).join(' | ')+openEnum(s.enum):'never';
 else if(s.oneOf || s.anyOf) result=(s.oneOf ?? s.anyOf)!.map(x=>'('+type(x)+')').join(' | ');
 else if(s.allOf) result=s.allOf.map(x=>'('+type(x)+')').join(' & ');
 else if(Array.isArray(s.type)) result=s.type.map(t=>type({...s,type:t})).join(' | ');
 else if(s.type==='null') result='null';
 else if(s.type==='string') result='string';
 else if(s.type==='integer') result='Integer';
 else if(s.type==='number') result='number';
 else if(s.type==='boolean') result='boolean';
 else if(s.type==='array') result='Array<'+type(s.items ?? {})+'>';
 else if(s.type==='object'||s.properties||s.additionalProperties) {
  // Upstream occasionally requires a property without declaring its schema (e.g. Halloween upgrade type).
  // Keep the required key visible as JSON rather than inventing a narrower type or dropping it.
  const properties:Record<string,Schema>={...s.properties};
  for(const key of [...s.required??[],...(s['x-sdk-relaxed-required'] as string[]|undefined)??[]])properties[key]??={};
  // wire_name: a required spec property is present on decoded models under both its wire name and its spec name.
  const wire=(s['x-sdk-wire-names'] as Record<string,string>|undefined)??{};
  const required=new Set([...s.required??[],...Object.entries(wire).filter(([name])=>s.required?.includes(name)).map(([,w])=>w)]);
  const aliasDoc=(k:string)=>Object.hasOwn(wire,k)?`/** Spec name of \`${wire[k]}\` (Torn sends \`${wire[k]}\`, spec-overrides.json wire_name); a non-enumerable alias on decoded models. */ `:Object.values(wire).includes(k)?`/** Wire name Torn sends for \`${Object.keys(wire).find(n=>wire[n]===k)}\` (spec-overrides.json wire_name). */ `:'';
  const fields=Object.entries(properties).map(([k,v])=>`${aliasDoc(k)||doc(v.description)}${q(k)}${required.has(k)?'':'?'}: ${type(v)}${required.has(k)?'':' | null'};`).join(' ');
  const additional=s.additionalProperties;
  if(!fields) result=additional===false?'Record<string, never>':`Record<string, ${typeof additional==='object'?type(additional):'JsonValue'}>`;
  else result=`{ ${fields} }`+(typeof additional==='object'?` & Record<string, ${type(additional)}>`:'');
 } else result='JsonValue';
 return s.nullable && !result.includes('null') ? `(${result}) | null` : result;
}
function deref(s:Schema):Schema {return s.$ref?deref(spec.components.schemas[s.$ref.split('/').at(-1)!]!):s;}
function merged(s:Schema):Schema {s=deref(s);if(!s.allOf)return s;const properties:Record<string,Schema>={...s.properties};const required=new Set(s.required);for(const p of s.allOf){const m=merged(p);Object.assign(properties,m.properties);for(const key of m.required??[])required.add(key);}return {...s,allOf:undefined,type:'object',properties,required:[...required]};}
function responseSchema(s:Schema):Schema {
 if(!s.anyOf)return s;
 const properties:Record<string,Schema>={};
 for(const part of s.anyOf){for(const [key,value] of Object.entries(merged(part).properties??{})){
  const old=properties[key];if(!old)properties[key]=value;else if(q(old)===q(value))continue;
  else if(key==='_metadata'){const a=merged(old),b=merged(value);properties[key]={type:'object',properties:{...a.properties,...b.properties},required:(a.required??[]).filter(k=>b.required?.includes(k))};}
  else {const choices=old.oneOf?[...old.oneOf]:[old];if(!choices.some(c=>q(c)===q(value)))choices.push(value);properties[key]={oneOf:choices};}
 }}
 return {type:'object',properties,required:[]};
}
const header='// Generated by bun run tools/generate.ts from Torn API '+spec.info.version+'. Do not edit.\n';
const modelLines=[header,"import type { Integer, JsonValue } from '../types.ts';",''];
const schemas:Record<string,Schema>={...spec.components.schemas};
for(const [name,s] of Object.entries(spec.components.schemas).sort(([a],[b])=>a.localeCompare(b))){if(doc(s.description))modelLines.push(doc(s.description).trimEnd());modelLines.push(`export type ${pascal(name)} = ${type(s)};`);}
const defs:Record<string,{path:string;parameters:Parameter[];response:string;text:boolean;camel:string;access:string|null;summary:string|null;stability:string|null;paginated:boolean;pagination?:{generic:boolean;items:string[][]}}>={};
// Operations whose response (or a union branch of it) carries `_metadata.links` are paginated. The item
// list of each links-bearing branch is located from the schema (never "the first array" of a live page).
const branchesOf=(input:Schema,depth=0):Schema[]=>{if(depth>20)return [];const s=deref(input);return [s,...[...s.anyOf??[],...s.oneOf??[],...s.allOf??[]].flatMap(b=>branchesOf(b,depth+1))];};
const hasLinks=(s:Schema)=>{const m=merged(s).properties?._metadata;return !!m&&branchesOf(m).some(b=>!!b.properties?.links);};
const arrayish=(input:Schema):boolean=>{const s=deref(input);const union=s.oneOf??s.anyOf;return s.type==='array'||(!!union&&union.some(b=>deref(b).type==='array')&&union.every(b=>['array','null'].includes(String(deref(b).type))));};
function listPath(branch:Schema):string[]|undefined {
 const props=Object.entries(merged(branch).properties??{}).filter(([name])=>name!=='_metadata');
 const top=props.find(([,v])=>arrayish(v));if(top)return [top[0]];
 for(const [name,v] of props){
  const inner=Object.entries(merged(v).properties??{}).filter(([,x])=>arrayish(x));
  const pick=inner.length===1?inner[0]:inner.find(([n])=>n==='items')??inner.find(([n])=>n==='listings')??inner.find(([n])=>n==='log')??inner[0];
  if(pick)return [name,pick[0]];
 }
 return undefined;
}
function pagination(schema:Schema):{generic:boolean;items:string[][]}|undefined {
 const top=deref(schema),union=top.anyOf??top.oneOf;
 const branches=union?union.filter(hasLinks):hasLinks(top)?[top]:[];
 if(!branches.length)return undefined;
 const items:string[][]=[];
 for(const branch of branches){const path=listPath(branch);if(path&&!items.some(p=>q(p)===q(path)))items.push(path);}
 return {generic:!!union,items};
}
const docs:Record<string,string>={};
for(const [path,item] of Object.entries(spec.paths).sort(([a],[b])=>a.localeCompare(b))){
 const op=item.get,name=pascal(op.operationId);const params:Parameter[]=[];
 for(let p of [...item.parameters??[],...op.parameters??[]]){if(p.$ref)p=spec.components.parameters[p.$ref.split('/').at(-1)!]!;if(p.name==='key')continue;const i=params.findIndex(x=>x.name===p.name&&x.in===p.in);if(i>=0)params[i]=p;else params.push(p);}
 const props:Record<string,Schema>={};for(const p of params){props[p.name]=p.schema??{};schemas[name+pascal(p.name)+'Parameter']=p.schema??{};modelLines.push(`export type ${name}${pascal(p.name)}Parameter = ${type(p.schema??{})};`);}
 const paramSchema:Schema={type:'object',properties:props,required:params.filter(x=>x.required||x.in==='path').map(x=>x.name),additionalProperties:false};schemas[name+'Params']=paramSchema;
 modelLines.push(`export type ${name}Params = ${type(paramSchema)};`);
 const content=op.responses['200']!.content,isText=!!content['text/csv'];const response=responseSchema(content['application/json']?.schema??{type:'string'});schemas[name+'Response']=response;
 modelLines.push(`export type ${name}Response = ${isText?'string':type(response)};`);
 // The required key access level comes from the shared access-levels.json.
 const access=accessLevels.operations[op.operationId];
 if(!access||access.path!==path)throw new Error(`access-levels.json has no entry for ${op.operationId} (${path}); re-vendor spec/shared`);
 const pages=isText?undefined:pagination(content['application/json']?.schema??{});
 defs[op.operationId]={path,parameters:params,response:name+'Response',text:isText,camel:camel(op.operationId),access:access?.access??null,summary:op.summary?clean(op.summary):null,stability:op['x-stability']??null,paginated:!!pages,...(pages?{pagination:pages}:{})};
 docs[op.operationId]=[op.summary&&clean(op.summary).replace(/([^.!?])$/,'$1.'),op.description&&clean(op.description),access&&`Required key access: ${access.access}.`,`\`GET ${path}\``].filter(Boolean).join(' ').replace(/\.\s*\./g,'.');
}
const pending:Record<string,Schema>={...spec.components.schemas};
function registerInline(input:Schema,name:string):string {
 if(input.$ref)return input.$ref.split('/').at(-1)!;
 let s=input.allOf?merged(input):input;
 let union=s.oneOf??s.anyOf??[];
 if(union.length){const nonnull=union.filter(p=>p.type!=='null');if(nonnull.length!==union.length)return registerInline(nonnull.length===1?nonnull[0]!:{oneOf:nonnull},name);}
 if(s.nullable){s={...s};delete s.nullable;return registerInline(s,name);}
 if(s.enum?.length||union.length||(s.type==='object'&&Object.keys(s.properties??{}).length)){
  let candidate=name,n=2;while(pending[candidate]&&q(pending[candidate])!==q(s))candidate=name+n++;
  pending[candidate]=s;return candidate;
 }
 if(s.type==='array')return registerInline(s.items??{},name+'Item');
 if(s.type==='object')return registerInline(typeof s.additionalProperties==='object'?s.additionalProperties:{},name+'Value');
 return '';
}
function specificity(s:Schema):number {s=merged(s);return s.type==='array'?specificity(s.items??{}):(s.required?.length??0)+Object.keys(s.properties??{}).length/1000;}
for(const [id,d] of Object.entries(defs)){
 const n=pascal(id);for(const p of d.parameters)registerInline(p.schema??{},n+pascal(p.name)+'Parameter');if(!d.text)registerInline(schemas[d.response]!,d.response);
}
const defined=new Set<string>();
while(true){const todo=Object.keys(pending).filter(n=>!defined.has(n)).sort();if(!todo.length)break;for(const name of todo){const s=merged(pending[name]!);defined.add(name);
 if(s.enum?.length)continue;
 const union=[...s.oneOf??s.anyOf??[]];if(union.length){union.sort((a,b)=>specificity(b)-specificity(a));union.forEach((branch,i)=>registerInline(branch,name+'Variant'+(i+1)));}
 else if(s.type==='object'&&Object.keys(s.properties??{}).length){for(const [key,part] of Object.entries(s.properties??{}).sort(([a],[b])=>a.localeCompare(b)))registerInline(part,name+pascal(key));if(s.additionalProperties)registerInline(typeof s.additionalProperties==='object'?s.additionalProperties:{},name+'AdditionalValue');}
 else registerInline(s,name+'Value');
}}
const exported=new Set(modelLines.filter(l=>l.startsWith('export type ')).map(l=>l.split(' ')[2]!));
for(const name of Object.keys(pending).sort())if(!exported.has(pascal(name))){modelLines.push(`export type ${pascal(name)} = ${type(pending[name]!)};`);schemas[name]=pending[name]!;}

const operations=[header,"import type { TornClient } from '../client.ts';","import type { ExecutionOptions } from '../types.ts';","import type { HttpTransport } from '../transport.ts';","import type * as M from './models.ts';","import { executeOperation } from './runtime.ts';",'export class OpenApi {','  constructor(private readonly client: TornClient<HttpTransport>) {}'];
for(const [id,d] of Object.entries(defs)){
 const n=pascal(id),optional=d.parameters.every(p=>!p.required&&p.in!=='path');const args=`params: M.${n}Params${optional?' = {}':''}, options?: ExecutionOptions`;
 operations.push(`  /** ${docs[id]} */`,`  ${d.camel}(${args}): Promise<M.${n}Response> { return executeOperation<M.${n}Response>(this.client, ${q(id)}, params, options); }`);
}
operations.push('}');
// One typed pager per paginated operation; non-generic pagers type their items from the list field.
const pagerLines=[header,"import type { TornClient } from '../client.ts';","import type { HttpTransport } from '../transport.ts';","import type { JsonValue } from '../types.ts';","import type * as M from './models.ts';","import { OperationPager, type PagerOptions } from '../pagination.ts';",'/** Typed pagers (`pages()`, `items()`, `collect()`) for every operation whose response carries `_metadata.links`. */','export class Pagers {','  constructor(private readonly client: TornClient<HttpTransport>) {}'];
const paginatedIds:string[]=[];
for(const [id,d] of Object.entries(defs)){
 if(!d.pagination)continue;paginatedIds.push(id);
 const n=pascal(id),optional=d.parameters.every(p=>!p.required&&p.in!=='path');
 const path=d.pagination.items[0];
 const item=d.pagination.generic||!path?'JsonValue':path.reduce((expr,key)=>`NonNullable<${expr}[${q(key)}]>`,`M.${n}Response`)+'[number]';
 const where=d.pagination.items.map(p=>'`'+p.join('.')+'`').join(', ')||'none';
 pagerLines.push(`  /** Pages of \`GET ${d.path}\` (${id}); items at ${where}${d.pagination.generic?' (generic: the branch list present on the page)':''}. */`,`  ${d.camel}(params: M.${n}Params${optional?' = {}':''}, options: PagerOptions = {}): OperationPager<M.${n}Response, ${item}> { return new OperationPager(this.client, ${q(id)}, params, options); }`);
}
pagerLines.push('}',`/** Every paginated operationId (${paginatedIds.length} at Torn API ${spec.info.version}). */`,`export const paginatedOperationIds = ${q(paginatedIds)} as const;`,'export type PaginatedOperationId = typeof paginatedOperationIds[number];');
const files:Record<string,string>={
 'src/generated/models.ts':modelLines.join('\n')+'\n',
 'src/generated/operations.ts':operations.join('\n')+'\n',
 'src/generated/pagers.ts':pagerLines.join('\n')+'\n',
 'src/generated/schema-data.ts':header+"import type { Schema } from '../schema.ts';\n"+`export const schemas: Record<string, Schema> = ${q(schemas)};\n`,
 'src/generated/operation-data.ts':header+"import type { OperationDefinition } from './runtime.ts';\n"+`export const operationDefinitions: Record<string, OperationDefinition> = ${q(defs)};\n`+`export const operationIds = ${q(Object.keys(defs))} as const;\nexport type OperationId = typeof operationIds[number];\nexport const specificationVersion = ${q(spec.info.version)};\nexport const specificationSha256 = ${q(metadata.sha256.toLowerCase())};\nexport const componentSchemaNames = ${q(Object.keys(spec.components.schemas).sort())} as const;\n`,
 'src/generated/enums.ts':header+"// Every enum exposes its known values and an is-known check; decoding accepts unknown values.\n"+
  `export const enumValues = {\n${Object.entries(schemas).filter(([,v])=>Array.isArray(v.enum)&&v.enum.length).map(([k,v])=>[pascal(k),v.enum] as const).sort(([a],[b])=>a.localeCompare(b)).map(([k,v])=>`  ${q(k)}: ${q(v)},`).join('\n')}\n} as const;\n`+
  "export type EnumName = keyof typeof enumValues;\n/** The literal values the pinned specification knows for an enum. */\nexport type KnownEnumValue<N extends EnumName> = (typeof enumValues)[N][number];\n"+
  "/** Known values of a generated enum, in specification order. */\nexport function knownEnumValues<N extends EnumName>(name: N): (typeof enumValues)[N] { return enumValues[name]; }\n"+
  "/** True when `value` is one of the enum's pinned values; false for an unknown (newer upstream) value. */\nexport function isKnownEnumValue<N extends EnumName>(name: N, value: unknown): value is KnownEnumValue<N> { return (enumValues[name] as readonly unknown[]).includes(value); }\n",
 'src/generated/index.ts':header+"export * from './models.ts';\nexport * from './operations.ts';\nexport * from './enums.ts';\nexport * from './error-codes.ts';\nexport * from './access-levels.ts';\nexport * from './pagers.ts';\nexport { operationDefinitions, operationIds, componentSchemaNames, specificationVersion, specificationSha256 } from './operation-data.ts';\nexport type { OperationId } from './operation-data.ts';\nexport { decodeModel, validateModel } from './runtime.ts';\n"
};
return files;
}
const files=generateSources(applySpecOverrides(spec));
// Error-code enum + policy table generated from the shared error-codes.json.
{
 const retry=errorCodes.retry as {max_attempts:number;base_delay_ms:number;max_delay_ms:number;jitter:string;retry_after_cap_ms:number;http_retry_statuses:number[];network_errors:string};
 const rows=errorCodes.codes.map(c=>`  ${c.code}: { code: ${c.code}, name: ${JSON.stringify(c.name)}, snake: ${JSON.stringify(c.snake)}, schema: ${JSON.stringify(c.schema)}, message: ${JSON.stringify(c.message)}, category: ${JSON.stringify(c.category)}, action: ${JSON.stringify(c.action)}, disableKey: ${JSON.stringify(c.disable_key)}, retryable: ${c.retryable} },`);
 files['src/generated/error-codes.ts']=generatedHeader('spec/shared/error-codes.json ('+errorCodes.spec_version+')')+
`/** Torn API error codes (\`{"error":{"code":N}}\`). Values outside this enum are kept as plain numbers. */
export enum TornErrorCode {
${errorCodes.codes.map(c=>`  /** ${cleanDoc(c.message)} */\n  ${c.name} = ${c.code},`).join('\n')}
}
export type TornErrorCategory = ${[...new Set(errorCodes.codes.map(c=>c.category))].map(v=>JSON.stringify(v)).join(' | ')};
/** What the executor does when Torn returns the code. */
export type TornErrorAction = ${[...new Set(errorCodes.codes.map(c=>c.action))].map(v=>JSON.stringify(v)).join(' | ')};
export type KeyDisablePolicy = ${[...new Set(errorCodes.codes.map(c=>c.disable_key))].map(v=>JSON.stringify(v)).join(' | ')};
export interface TornErrorCodeInfo {
  readonly code: number; readonly name: string; readonly snake: string; readonly schema: string; readonly message: string;
  readonly category: TornErrorCategory; readonly action: TornErrorAction; readonly disableKey: KeyDisablePolicy; readonly retryable: boolean;
}
export const tornErrorCodes: Readonly<Record<number, TornErrorCodeInfo>> = {
${rows.join('\n')}
};
/** Policy for a Torn error code, or undefined for codes newer than this SDK (treated as \`fail\`). */
export function tornErrorCodeInfo(code: number | undefined): TornErrorCodeInfo | undefined { return code === undefined ? undefined : tornErrorCodes[code]; }
/** Retry defaults. */
export const defaultRetryPolicy = { maxAttempts: ${retry.max_attempts}, baseDelayMs: ${retry.base_delay_ms}, maxDelayMs: ${retry.max_delay_ms}, jitter: ${JSON.stringify(retry.jitter)} as "full" | "none", retryAfterCapMs: ${retry.retry_after_cap_ms}, httpRetryStatuses: ${JSON.stringify(retry.http_retry_statuses)} as readonly number[], networkErrors: ${JSON.stringify(retry.network_errors)} } as const;
`;
}
// Per-operation access levels plus per-selection levels derived from each selection's endpoints.
{
 const order=accessLevels.order;
 const selectionAccess:Record<string,Record<string,string>>={};
 const byPath=new Map(Object.values(accessLevels.operations).map(o=>[o.path,o.access]));
 for(const [resource,caps] of Object.entries((capabilities as unknown as {resources:Record<string,{selections?:{name:string;endpoints?:string[]}[]}>}).resources).sort(([a],[b])=>a.localeCompare(b))){
  for(const selection of caps.selections??[]){
   // The least restrictive endpoint wins so checkAccess never refuses a call Torn would serve.
   const levels=(selection.endpoints??[]).map(e=>byPath.get(e)).filter((v):v is string=>!!v).sort((a,b)=>order.indexOf(a)-order.indexOf(b));
   if(levels[0])(selectionAccess[resource]??={})[selection.name]=levels[0];
  }
 }
 files['src/generated/access-levels.ts']=generatedHeader('spec/shared/access-levels.json ('+accessLevels.spec_version+')')+
`/** Torn key access levels, least to most privileged (\`custom\` keys are checked by Torn itself). */
export const accessLevelOrder = ${JSON.stringify(order)} as const;
export type AccessLevel = typeof accessLevelOrder[number];
/** Required key access level per operationId. */
export const operationAccessLevels: Readonly<Record<string, AccessLevel>> = ${JSON.stringify(Object.fromEntries(Object.entries(accessLevels.operations).sort(([a],[b])=>a.localeCompare(b)).map(([k,v])=>[k,v.access])))};
/** Required key access level per resource selection (least restrictive endpoint serving it). */
export const selectionAccessLevels: Readonly<Record<string, Readonly<Record<string, AccessLevel>>>> = ${JSON.stringify(selectionAccess)};
/** True when a key of level \`have\` may call something requiring \`need\`. Custom keys are never refused client-side. */
export function accessLevelSatisfies(have: AccessLevel, need: AccessLevel): boolean {
  if (have === "custom" || need === "custom") return true;
  return accessLevelOrder.indexOf(have) >= accessLevelOrder.indexOf(need);
}
`;
}
// Default response-cache TTLs from the spec's own cache notes ("Cached selection (15 minutes ...)").
{
 const ttlOf=(text:string|undefined):number|undefined=>{
  if(!text)return undefined;
  const explicit=/cached(?: selection)?(?: for)?\s*\(?\s*(\d+)\s*(second|minute|hour)s?/i.exec(text);
  if(explicit)return Number(explicit[1])*({second:1000,minute:60_000,hour:3_600_000} as Record<string,number>)[explicit[2]!.toLowerCase()]!;
  return /globally cached/i.test(text)?60_000:undefined;
 };
 const operationTtl:Record<string,number>={};const byPath=new Map<string,number>();
 for(const [path,item] of Object.entries(spec.paths).sort(([a],[b])=>a.localeCompare(b))){const ttl=ttlOf(item.get.description);if(ttl!==undefined){operationTtl[item.get.operationId]=ttl;byPath.set(path,ttl);}}
 const selectionTtl:Record<string,Record<string,number>>={};
 for(const [resource,caps] of Object.entries((capabilities as unknown as {resources:Record<string,{selections?:{name:string;endpoints?:string[]}[]}>}).resources).sort(([a],[b])=>a.localeCompare(b))){
  for(const selection of caps.selections??[]){const ttls=(selection.endpoints??[]).map(e=>byPath.get(e)).filter((v):v is number=>v!==undefined);if(ttls.length)(selectionTtl[resource]??={})[selection.name]=Math.min(...ttls);}
 }
 files['src/generated/cache-policy.ts']=generatedHeader('the cache notes in Torn API '+spec.info.version+' operation descriptions')+
`/** Default response-cache TTL (ms) per operationId, parsed from the upstream "Cached selection" notes. */
export const operationCacheTtlMs: Readonly<Record<string, number>> = ${JSON.stringify(operationTtl)};
/** Default response-cache TTL (ms) per resource selection (shortest TTL among the endpoints serving it). */
export const selectionCacheTtlMs: Readonly<Record<string, Readonly<Record<string, number>>>> = ${JSON.stringify(selectionTtl)};
`;
 files['src/generated/index.ts']+="export * from './cache-policy.ts';\n";
 // The shared overrides the generator applied, embedded for runtime inspection.
 files['src/generated/spec-overrides.ts']=generatedHeader('spec/shared/spec-overrides.json')+`/** Spec defects proven by live sweeps and applied by the generator (\`optional\`, \`wire_name\`, \`type\`). */\nexport const SPEC_OVERRIDES = ${JSON.stringify(sharedOverrides,null,2)} as const;\n`;
 files['src/generated/index.ts']+="export * from './spec-overrides.ts';\n";
}
let stale=false;
for(const [path,source] of Object.entries(files)){const target=resolve(root,path);if(Bun.argv.includes('--check')){if(!await Bun.file(target).exists()||await Bun.file(target).text()!==source){console.error('Stale generated file: '+path);stale=true;}}else{await mkdir(resolve(target,'..'),{recursive:true});await Bun.write(target,source);}}
if(stale)process.exit(1);
console.log(`${Bun.argv.includes('--check')?'Verified':'Generated'} ${Object.keys(spec.components.schemas).length} component schemas, ${Object.keys(spec.paths).length} operations, ${Object.values(spec.paths).filter(x=>!!x.get.responses['200']?.content['text/csv']).length} CSV operations.`);
