# CreateRouterResponseResponse


## Supported Types

### `operations.CreateRouterResponseResponseBody`

```typescript
const value: operations.CreateRouterResponseResponseBody = {
  background: false,
  completedAt: 330587,
  createdAt: 47938,
  error: {
    code: "<value>",
    message: "<value>",
    param: "<value>",
    type: "<value>",
  },
  frequencyPenalty: 5380.93,
  id: "<id>",
  incompleteDetails: {
    reason: "<value>",
  },
  input: [
    "<value 1>",
    "<value 2>",
    "<value 3>",
  ],
  instructions: "<value>",
  maxOutputTokens: 791669,
  maxToolCalls: 370768,
  metadata: {},
  model: "CX-9",
  object: "<value>",
  output: [],
  parallelToolCalls: false,
  presencePenalty: 592.22,
  previousResponseId: "<id>",
  promptCacheKey: "<value>",
  promptCacheOptions: {},
  promptCacheRetention: "<value>",
  reasoning: {},
  safetyIdentifier: "<value>",
  serviceTier: "flex",
  status: "completed",
  store: true,
  temperature: 2283.65,
  text: "<value>",
  toolChoice: "<value>",
  tools: [],
  topLogprobs: 959224,
  topP: 3496.76,
  truncation: "auto",
  usage: {
    inputTokens: 276387,
    inputTokensDetails: {
      cacheCreationTokens: 49885,
      cacheWriteTokens: 905586,
      cachedTokens: 432413,
    },
    outputTokens: 725695,
    outputTokensDetails: {
      reasoningTokens: 91824,
    },
    totalTokens: 938481,
  },
  user: "Garry8",
};
```

### `EventStream<operations.CreateRouterResponseResponsesResponseBody>`

