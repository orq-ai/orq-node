# CountAnthropicMessageTokens2AnthropicRequestRequestBodyCacheControl

Prompt-cache marker. Placed on the last block whose prefix should be cached.

## Example Usage

```typescript
import { CountAnthropicMessageTokens2AnthropicRequestRequestBodyCacheControl } from "@orq-ai/node/models/operations";

let value: CountAnthropicMessageTokens2AnthropicRequestRequestBodyCacheControl =
  {
    type: "ephemeral",
  };
```

## Fields

| Field                                                                                                                                                                                            | Type                                                                                                                                                                                             | Required                                                                                                                                                                                         | Description                                                                                                                                                                                      |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ttl`                                                                                                                                                                                            | [operations.CountAnthropicMessageTokens2AnthropicRequestRequestBodyTtl](../../models/operations/countanthropicmessagetokens2anthropicrequestrequestbodyttl.md)                                   | :heavy_minus_sign:                                                                                                                                                                               | Cache lifetime. Defaults to 5m.                                                                                                                                                                  |
| `type`                                                                                                                                                                                           | [operations.CountAnthropicMessageTokens2AnthropicRequestRequestBodyMessagesContent5Type](../../models/operations/countanthropicmessagetokens2anthropicrequestrequestbodymessagescontent5type.md) | :heavy_check_mark:                                                                                                                                                                               | Cache control type.                                                                                                                                                                              |