// Run from a fresh consumer directory with the packed SDK installed.
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { once } from "node:events";
import { Orq } from "@orq-ai/node";
import { RunnableLambda } from "@langchain/core/runnables";

process.env.LANGCHAIN_CALLBACKS_BACKGROUND = "false";
const require = createRequire(import.meta.url);
const token = "local-hook-test";
const seen = [];
const reply = JSON.stringify({
  id: "local", created: "2025-01-01T00:00:00Z", object: "chat", model: "sample",
  provider: "openai", is_final: true, telemetry: { trace_id: "a", span_id: "b" }, choices: []
});
const server = createServer(async (req, res) => {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  seen.push({ path: req.url, method: req.method, headers: req.headers, body: JSON.parse(Buffer.concat(chunks).toString()) });
  if (req.url === "/v2/deployments/stream") {
    res.writeHead(200, { "Content-Type": "text/event-stream" });
    res.write(`data: ${reply}\n\n`);
    res.end("data: [DONE]\n\ndata: {}\n\n");
  } else {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(req.url === "/v2/deployments/invoke" ? reply : "{}");
  }
});
server.listen(0, "127.0.0.1");
await once(server, "listening");
const url = `http://127.0.0.1:${server.address().port}`;
const headers = { contactId: "demo", environment: "staging" };
const input = { key: "my-deployment", context: { custom: "kept" } };
function takeRequests(path) {
  const requests = seen.splice(0);
  assert.ok(requests.length, `No requests for ${path}`);
  for (const r of requests) {
    assert.equal(r.path, path);
    assert.equal(r.method, "POST");
    assert.equal(r.headers.authorization, `Bearer ${token}`);
  }
  return requests;
}
function deployment(path, stream) {
  const requests = takeRequests(`/v2/deployments/${path}`);
  assert.equal(requests.length, 1);
  const [{ headers: h, body }] = requests;
  assert.equal(h["x-orq-contact-id"], "demo");
  assert.equal(h.contactid, undefined);
  assert.equal(h.environment, undefined);
  assert.equal(body.stream, stream);
  assert.deepEqual(body.context, { custom: "kept", environments: "staging" });
}
function spans() {
  return takeRequests("/v2/otel/v1/traces").flatMap(({ body }) =>
    body.resourceSpans.flatMap(({ scopeSpans }) => scopeSpans.flatMap(s => s.spans)));
}
try {
  if (!process.argv.includes("--reference")) {
    for (const path of ["node", "core", "lib/config", "lib/event-streams", "lib/files", "lib/http", "lib/retries", "lib/sdks"]) {
      const entry = "@orq-ai/node/" + path;
      assert.equal(require(entry), require(entry + ".js"));
      assert.equal((await import(entry)).default, require(entry));
    }
    assert.equal(require("@orq-ai/node/types"), require("@orq-ai/node/types/index.js"));
    const { Orq: LazyOrq } = await import("@orq-ai/node/node");
    const { HTTPClient } = await import("@orq-ai/node/lib/http");
    const lazy = new LazyOrq({ serverURL: url, apiKey: token, httpClient: new HTTPClient() });
    assert.equal((await lazy.deployments.invoke(input, { headers })).id, "local");
    deployment("invoke", false);
    console.log("Documented entry points and lazy invocation passed");
    for (const section of ["errors", "operations", "components"]) {
      const entry = "@orq-ai/node/models/" + section;
      assert.equal(require(entry), require(entry + "/index.js"));
      assert.equal((await import(entry)).default, require(entry));
    }
  }
  const sdk = new Orq({ serverURL: url, apiKey: token });
  assert.equal((await sdk.deployments.invoke(input, { headers })).id, "local");
  deployment("invoke", false);
  const stream = await sdk.deployments.stream(input, { headers });
  const results = [];
  for await (const event of stream) results.push(event.data.id);
  assert.deepEqual(results, ["local"]);
  deployment("stream", true);
  console.log("Deployment hooks and SSE passed");
  const exports = [await import("@orq-ai/node/langchain")];
  if (!process.argv.includes("--reference")) exports.push(require("@orq-ai/node/langchain"));
  for (const lc of exports) {
    for (const Handler of [lc.OrqLangchainCallback, lc.AsyncOrqLangchainCallback]) {
      const handler = new Handler(token, url);
      const root = randomUUID(), child = randomUUID();
      await handler.handleChainStart({ id: ["Chain"] }, { input: "demo" }, root);
      await handler.handleToolStart({ id: ["Tool"] }, "ping", child, root);
      await handler.handleToolEnd("pong", child);
      await handler.handleChainEnd({ output: "ok" }, root);
      await handler.close();
      const trace = spans();
      assert.equal(trace.length, 2);
      const parent = trace.find(s => !s.parentSpanId);
      assert.ok(parent);
      const tool = trace.find(s => s.parentSpanId === parent.spanId);
      assert.ok(tool);
      assert.equal(tool.traceId, parent.traceId);
      const callback = new Handler(token, url);
      const runnable = RunnableLambda.from(async (text) => text.toUpperCase());
      assert.equal(await runnable.invoke("abc", { callbacks: [callback] }), "ABC");
      await callback.close();
      assert.equal(spans().length, 1);
    }
  }
  const lc = exports[0];
  lc.setup({ apiKey: token, apiUrl: url });
  assert.ok(lc.getHandler() instanceof lc.OrqLangchainCallback);
  const auto = RunnableLambda.from(async (text) => text.toUpperCase());
  assert.equal(await auto.invoke("auto"), "AUTO");
  await lc.teardown();
  assert.equal(spans().length, 1);
  assert.equal(lc.getHandler(), null);
  console.log(`LangChain callbacks, OTLP and setup/teardown passed in ${exports.length} module format(s)`);
} finally {
  server.close();
  server.closeAllConnections();
}
