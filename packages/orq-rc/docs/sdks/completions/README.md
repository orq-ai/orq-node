# Router.Completions

## Overview

### Available Operations

* [create](#create) - Create completion

## create

For sending requests to legacy completion models

### Example Usage

<!-- UsageSnippet language="typescript" operationID="createCompletion" method="post" path="/v2/router/completions" -->
```typescript
import { Orq } from "@orq-ai/node";

const orq = new Orq({
  apiKey: process.env["ORQ_API_KEY"] ?? "",
});

async function run() {
  const result = await orq.router.completions.create({
    model: "XC90",
    prompt: "<value>",
    retry: {
      count: 3,
      onCodes: [
        429,
        500,
        502,
        503,
        504,
      ],
    },
    cache: {
      type: "exact_match",
    },
    loadBalancer: {
      type: "weight_based",
      models: [
        {
          model: "openai/gpt-4o",
          weight: 0.7,
        },
      ],
    },
    timeout: {
      callTimeout: 30000,
    },
    orq: {
      retry: {
        count: 3,
        onCodes: [
          429,
          500,
          502,
        ],
      },
      fallbacks: [
        {
          model: "openai/gpt-5",
        },
        {
          model: "anthropic/claude-4-opus",
        },
      ],
      identity: {
        id: "identity_01ARZ3NDEKTSV4RRFFQ69G5FAV",
        displayName: "Jane Doe",
        email: "jane.doe@example.com",
      },
      thread: {
        id: "thread_01ARZ3NDEKTSV4RRFFQ69G5FAV",
        tags: [
          "customer-support",
        ],
      },
      inputs: {
        "customer_name": "John Smith",
        "issue_type": "billing",
      },
      cache: {
        type: "exact_match",
      },
      knowledgeBases: [
        {
          topK: 5,
          knowledgeId: "knowledge_01ARZ3NDEKTSV4RRFFQ69G5FAV",
        },
      ],
      timeout: {
        callTimeout: 30000,
      },
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { OrqCore } from "@orq-ai/node/core.js";
import { routerCompletionsCreate } from "@orq-ai/node/funcs/routerCompletionsCreate.js";

// Use `OrqCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const orq = new OrqCore({
  apiKey: process.env["ORQ_API_KEY"] ?? "",
});

async function run() {
  const res = await routerCompletionsCreate(orq, {
    model: "XC90",
    prompt: "<value>",
    retry: {
      count: 3,
      onCodes: [
        429,
        500,
        502,
        503,
        504,
      ],
    },
    cache: {
      type: "exact_match",
    },
    loadBalancer: {
      type: "weight_based",
      models: [
        {
          model: "openai/gpt-4o",
          weight: 0.7,
        },
      ],
    },
    timeout: {
      callTimeout: 30000,
    },
    orq: {
      retry: {
        count: 3,
        onCodes: [
          429,
          500,
          502,
        ],
      },
      fallbacks: [
        {
          model: "openai/gpt-5",
        },
        {
          model: "anthropic/claude-4-opus",
        },
      ],
      identity: {
        id: "identity_01ARZ3NDEKTSV4RRFFQ69G5FAV",
        displayName: "Jane Doe",
        email: "jane.doe@example.com",
      },
      thread: {
        id: "thread_01ARZ3NDEKTSV4RRFFQ69G5FAV",
        tags: [
          "customer-support",
        ],
      },
      inputs: {
        "customer_name": "John Smith",
        "issue_type": "billing",
      },
      cache: {
        type: "exact_match",
      },
      knowledgeBases: [
        {
          topK: 5,
          knowledgeId: "knowledge_01ARZ3NDEKTSV4RRFFQ69G5FAV",
        },
      ],
      timeout: {
        callTimeout: 30000,
      },
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("routerCompletionsCreate failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.CreateCompletionRequestBody](../../models/operations/createcompletionrequestbody.md)                                                                               | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.CreateCompletionResponse](../../models/operations/createcompletionresponse.md)\>**

### Errors

| Error Type              | Status Code             | Content Type            |
| ----------------------- | ----------------------- | ----------------------- |
| errors.APIErrorResponse | 401                     | application/json        |
| errors.APIError         | 4XX, 5XX                | \*/\*                   |