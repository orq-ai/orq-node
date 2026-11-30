# CountAnthropicMessageTokensRequestBody

## Example Usage

```typescript
import { CountAnthropicMessageTokensRequestBody } from "@orq-ai/node/models/operations";

let value: CountAnthropicMessageTokensRequestBody = {
  messages: [
    {
      content: [
        {
          id: "<id>",
          name: "<value>",
          type: "tool_use",
        },
      ],
      role: "user",
    },
  ],
  model: "Jetta",
};
```

## Fields

| Field                                                                                                              | Type                                                                                                               | Required                                                                                                           | Description                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `cacheControl`                                                                                                     | [components.PublicAnthropicCacheControl](../../models/components/publicanthropiccachecontrol.md)                   | :heavy_minus_sign:                                                                                                 | N/A                                                                                                                |
| `messages`                                                                                                         | [operations.CountAnthropicMessageTokensMessages](../../models/operations/countanthropicmessagetokensmessages.md)[] | :heavy_check_mark:                                                                                                 | Conversation so far, oldest turn first.                                                                            |
| `model`                                                                                                            | *string*                                                                                                           | :heavy_check_mark:                                                                                                 | Model whose tokenizer counts the request.                                                                          |
| `outputConfig`                                                                                                     | Record<string, *any*>                                                                                              | :heavy_minus_sign:                                                                                                 | Output shaping for the request.                                                                                    |
| `system`                                                                                                           | *operations.CountAnthropicMessageTokensSystem*                                                                     | :heavy_minus_sign:                                                                                                 | System prompt: a string, or an array of text blocks that can each carry cache_control.                             |
| `thinking`                                                                                                         | *operations.CountAnthropicMessageTokensThinking*                                                                   | :heavy_minus_sign:                                                                                                 | Extended thinking configuration.                                                                                   |
| `toolChoice`                                                                                                       | *operations.CountAnthropicMessageTokensToolChoice*                                                                 | :heavy_minus_sign:                                                                                                 | Tool selection policy.                                                                                             |
| `tools`                                                                                                            | *operations.CountAnthropicMessageTokensTools*[]                                                                    | :heavy_minus_sign:                                                                                                 | Tools the model may call: custom tools with an input_schema, or Anthropic server tools such as web_search.         |