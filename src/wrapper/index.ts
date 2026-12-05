import { TornClient } from "../client.ts";
import type { HttpTransport } from "../transport.ts";
import type { ExecutorConfigInput } from "../config.ts";
import type { ExecutorDependencies, KeyStateInfo } from "../executor.ts";
import type { ExecutionOptions } from "../types.ts";
import type { KeyInfoResponse } from "../generated/models.ts";
import { OpenApi } from "../generated/operations.ts";
import type { Pagers } from "../generated/pagers.ts";
import { UserApi } from "./user.ts";
import { CompanyApi } from "./company.ts";
import { FactionApi } from "./faction.ts";
import { ForumApi } from "./forum.ts";
import { KeyApi } from "./key.ts";
import { MarketApi } from "./market.ts";
import { PropertyApi } from "./property.ts";
import { RacingApi } from "./racing.ts";
import { TornApi } from "./torn.ts";
export * from "./options.ts";
export * from "./runtime.ts";
export * from "./user.ts";
export * from "./company.ts";
export * from "./faction.ts";
export * from "./forum.ts";
export * from "./key.ts";
export * from "./market.ts";
export * from "./property.ts";
export * from "./racing.ts";
export * from "./torn.ts";
export { facadeManifest } from "./manifest.ts";

/** Ergonomic facade over the planner, executor, and all exact OpenAPI operations. */
export class TornSdk {
  constructor(private readonly underlyingClient:TornClient<HttpTransport>){}
  static new(client:TornClient<HttpTransport>):TornSdk{return new TornSdk(client);}
  /** Keys from `TORN_API_KEY` / `TORN_API_KEYS` on Node, Bun and Deno. */
  static async fromEnv(capabilitiesPath?:string,env?:Record<string,string|undefined>):Promise<TornSdk>{return new TornSdk(capabilitiesPath?await TornClient.fromEnvWithCapabilities(capabilitiesPath,env):TornClient.fromEnv(env));}
  /** Synchronous {@link TornSdk.fromEnv} without a capabilities file (process env over `./.env`). */
  static fromEnvSync(env?:Record<string,string|undefined>):TornSdk{return new TornSdk(TornClient.fromEnv(env));}
  static withApiKeys(keys:Iterable<string>,config:ExecutorConfigInput={},dependencies:ExecutorDependencies={}):TornSdk{return new TornSdk(TornClient.withApiKeys(keys,config,dependencies));}
  /** Use a custom HttpTransport (instrumented fetch, test double, ...). */
  static withTransport(transport:HttpTransport,keys:Iterable<string>,config:ExecutorConfigInput={},dependencies:ExecutorDependencies={}):TornSdk{return new TornSdk(TornClient.withTransport(transport,keys,config,dependencies));}
  /** A client with a single key (no pool): `TornSdk.withKey(process.env.TORN_API_KEY!)`. */
  static withKey(key:string,config:ExecutorConfigInput={},dependencies:ExecutorDependencies={}):TornSdk{return TornSdk.withApiKeys([key],config,dependencies);}
  client():TornClient<HttpTransport>{return this.underlyingClient;}
  /** Generated typed pagers for every paginated operation. */
  pagers():Pagers{return this.underlyingClient.pagers();}
  openapi():OpenApi{return new OpenApi(this.underlyingClient);}
  user():UserApi{return new UserApi(this.underlyingClient);}
  company():CompanyApi{return new CompanyApi(this.underlyingClient);}
  faction():FactionApi{return new FactionApi(this.underlyingClient);}
  forum():ForumApi{return new ForumApi(this.underlyingClient);}
  key():KeyApi{return new KeyApi(this.underlyingClient);}
  market():MarketApi{return new MarketApi(this.underlyingClient);}
  property():PropertyApi{return new PropertyApi(this.underlyingClient);}
  racing():RacingApi{return new RacingApi(this.underlyingClient);}
  torn():TornApi{return new TornApi(this.underlyingClient);}
  /** Redacted per-key states. */
  keyStates():KeyStateInfo[]{return this.underlyingClient.keyStates();}
  /** Typed `key/info`. */
  keyInfo(options:ExecutionOptions={}):Promise<KeyInfoResponse>{return this.underlyingClient.keyInfo(options);}
  toJSON():object{return {client:this.underlyingClient.toJSON()};}
  [Symbol.for("nodejs.util.inspect.custom")]():object{return this.toJSON();}
  toString():string{return `TornSdk(${this.underlyingClient.toString()})`;}
}
