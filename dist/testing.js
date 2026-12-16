import {
  parseLosslessJson2,
  stringifyLosslessJson2,
  readTextFile2,
  buildUrl2,
  TornClient2,
  TornSdk2
} from "./chunks/index-e3xn2gdh.js";
import {
  keyHint2,
  TransportError2
} from "./chunks/index-7ds6fgve.js";

// src/testing.ts
class MockTransport {
  requests = [];
  #queue = [];
  #responder;
  constructor(script = []) {
    if (typeof script === "function")
      this.#responder = script;
    else
      this.#queue.push(...script);
  }
  enqueue(...responses) {
    this.#queue.push(...responses);
    return this;
  }
  respondJson(body, status = 200, headers = {}) {
    return this.enqueue({ status, body, headers });
  }
  respondTornError(code, message = "error", headers = {}) {
    return this.enqueue({ ...tornError(code, message), headers });
  }
  respondNetworkError(message = "mock network error") {
    return this.enqueue({ networkError: message });
  }
  respondFixture(path, status = 200, headers = {}) {
    return this.enqueue({ status, fixture: path, headers });
  }
  get pending() {
    return this.#queue.length;
  }
  remaining() {
    return this.#queue.length;
  }
  async execute(request) {
    request.signal?.throwIfAborted();
    const v1 = request.apiVersion === "v1";
    const url = buildUrl2(request.baseUrl, request.path, request.query);
    const recorded = { method: request.method, apiVersion: v1 ? "v1" : "v2", path: url.pathname, query: { ...request.query }, ...request.headers ? { headers: { ...request.headers } } : {}, url: url.toString() };
    Object.defineProperty(recorded, "apiKey", { value: request.apiKey, enumerable: false });
    const safe = () => ({ ...recorded, apiKey: keyHint2(request.apiKey) });
    Object.defineProperty(recorded, "toJSON", { value: safe });
    Object.defineProperty(recorded, Symbol.for("nodejs.util.inspect.custom"), { value: safe });
    Object.defineProperty(recorded, "toString", { value: () => `RecordedRequest(${recorded.method} ${recorded.path})` });
    this.requests.push(recorded);
    const reply = this.#responder?.(recorded) ?? this.#queue.shift();
    if (!reply)
      throw new Error(`MockTransport: no scripted response for request #${this.requests.length} (${recorded.path})`);
    if (reply.networkError)
      throw new TransportError2(typeof reply.networkError === "string" ? reply.networkError : "mock network error");
    const body = reply.fixture !== undefined ? await readTextFile2(reply.fixture) : typeof reply.body === "string" ? reply.body : reply.body === undefined ? "" : stringifyLosslessJson2(reply.body);
    const headers = Object.fromEntries(Object.entries(reply.headers ?? {}).map(([name, value]) => [name.toLowerCase(), value]));
    return { status: reply.status ?? 200, body, headers };
  }
  expectRequest(index, expected) {
    const request = this.requests[index];
    if (!request)
      throw new Error(`MockTransport: expected request #${index + 1}, only ${this.requests.length} were sent`);
    const fail = (what) => {
      throw new Error(`MockTransport: request #${index + 1} ${what}`);
    };
    if (expected.path !== undefined && request.path !== expected.path)
      fail(`path ${request.path} !== ${expected.path}`);
    if (expected.apiVersion !== undefined && request.apiVersion !== expected.apiVersion)
      fail(`apiVersion ${request.apiVersion} !== ${expected.apiVersion}`);
    if (expected.apiKey !== undefined && request.apiKey !== expected.apiKey)
      fail(`used key ${keyHint2(request.apiKey)}, expected ${keyHint2(expected.apiKey)}`);
    for (const [name, value] of Object.entries(expected.query ?? {}))
      if (request.query[name] !== value)
        fail(`query ${name}=${request.query[name]} !== ${value}`);
    for (const name of expected.absentQuery ?? [])
      if (Object.hasOwn(request.query, name))
        fail(`unexpectedly carries query '${name}'`);
    return request;
  }
  assertRequest(index, path) {
    return this.expectRequest(index, { path });
  }
  assertQuery(index, subset) {
    return this.expectRequest(index, { query: Object.fromEntries(Object.entries(subset).map(([name, value]) => [name, String(value)])) });
  }
  assertDone() {
    if (this.#queue.length)
      throw new Error(`MockTransport: ${this.#queue.length} scripted response(s) were not used`);
  }
}
var jsonResponse = (body, status = 200, headers = {}) => ({ status, body, headers });
var tornError = (code, message = "error") => ({ status: 200, body: { error: { code, error: message } } });

class VirtualScheduler {
  time;
  sleeps = [];
  constructor(startMs = 0) {
    this.time = startMs;
  }
  now() {
    return this.time;
  }
  advance(ms) {
    if (!(ms >= 0))
      throw new RangeError("advance() needs a non-negative duration");
    this.time += ms;
    return this;
  }
  set(ms) {
    this.time = ms;
    return this;
  }
  async sleep(ms, signal) {
    signal?.throwIfAborted();
    this.sleeps.push(ms);
    this.time += ms;
  }
}
function mockSdk(script = [], options = {}) {
  const transport = new MockTransport(script), clock = new VirtualScheduler(options.startMs ?? 0);
  const client = TornClient2.withTransport(transport, options.keys ?? ["TEST_KEY_0000001"], { jitter: "none", ...options.config }, { scheduler: clock, ...options.dependencies });
  return { sdk: new TornSdk2(client), client, transport, clock };
}
var tornErrorResponse = tornError;
var networkErrorResponse = (message = "mock network error") => ({ networkError: message });
var fixtureResponse = (path, status = 200, headers = {}) => ({ status, fixture: path, headers });
function mockClient(script = [], options = {}) {
  const { client, transport, clock } = mockSdk(script, options);
  return { client, transport, clock };
}
async function loadFixture(path) {
  return readTextFile2(path);
}
async function loadJsonFixture(path) {
  return parseLosslessJson2(await readTextFile2(path));
}
export {
  MockTransport,
  VirtualScheduler,
  fixtureResponse,
  jsonResponse,
  loadFixture,
  loadJsonFixture,
  mockClient,
  mockSdk,
  networkErrorResponse,
  tornError,
  tornErrorResponse
};

//# debugId=864BE930BF06F27864756E2164756E21
//# sourceMappingURL=testing.js.map
