# CountAnthropicMessageTokens2AnthropicRequestRequestBodyMessagesCacheControl

Prompt-cache marker. Placed on the last block whose prefix should be cached.

## Example Usage

```typescript
import { CountAnthropicMessageTokens2AnthropicRequestRequestBodyMessagesCacheControl } from "@orq-ai/node/models/operations";

let value:
  CountAnthropicMessageTokens2AnthropicRequestRequestBodyMessagesCacheControl =
    {
      type: "ephemeral",
    };
```

## Fields

| Field                                                                                                                                                                                            | Type                                                                                                                                                                                             | Required                                                                                                                                                                                         | Description                                                                                                                                                                                      |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ttl`                                                                                                                                                                                            | [operations.CountAnthropicMessageTokens2AnthropicRequestRequestBodyMessagesTtl](../../models/operations/countanthropicmessagetokens2anthropicrequestrequestbodymessagesttl.md)                   | :heavy_minus_sign:                                                                                                                                                                               | Cache lifetime. Defaults to 5m.                                                                                                                                                                  |
| `type`                                                                                                                                                                                           | [operations.CountAnthropicMessageTokens2AnthropicRequestRequestBodyMessagesContent2Type](../../models/operations/countanthropicmessagetokens2anthropicrequestrequestbodymessagescontent2type.md) | :heavy_check_mark:                                                                                                                                                                               | Cache control type.                                                                                                                                                                              |