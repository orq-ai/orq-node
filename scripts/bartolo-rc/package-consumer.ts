// Compiled as both .cts and .mts from a fresh tarball installation.
import { Orq } from "@orq-ai/node";
import { Orq as LazyOrq } from "@orq-ai/node/node";
import { HTTPClient } from "@orq-ai/node/lib/http";
import type { APIError } from "@orq-ai/node/models/errors";
import type { DeploymentInvokeResponseBody, CreatePromptMetadata } from "@orq-ai/node/models/operations";
import type * as Components from "@orq-ai/node/models/components";
export type ConsumerModels = [APIError, DeploymentInvokeResponseBody, CreatePromptMetadata, Components.APIError];
import { OrqLangchainCallback, AsyncOrqLangchainCallback, getHandler, setup, teardown } from "@orq-ai/node/langchain";
import { RunnableLambda } from "@langchain/core/runnables";

export async function example(localURL: string) {
  const sdk = new Orq({ serverURL: localURL, apiKey: "test" });
  const result = await sdk.deployments.invoke({ key: "test" });
  const lazy = new LazyOrq({ serverURL: localURL, httpClient: new HTTPClient() });
  const lazyResult: typeof result = await lazy.deployments.invoke({ key: "test" });
  const callback = new OrqLangchainCallback("test", localURL);
  const other = new AsyncOrqLangchainCallback("test", localURL);
  const runner = RunnableLambda.from(async (text: string) => text.trim());
  await runner.invoke("demo", { callbacks: [callback, other] });
  await Promise.all([callback.close(), other.close()]);
  setup({ apiKey: "test", apiUrl: localURL });
  const registered: OrqLangchainCallback | null = getHandler();
  await teardown();
  return { registered, id: result?.id, lazyId: lazyResult?.id };
}
