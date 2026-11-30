# CountAnthropicMessageTokens2AnthropicRequestRequestBodyMessagesContentCacheControl

Prompt-cache marker. Placed on the last block whose prefix should be cached.

## Example Usage

```typescript
import {
  CountAnthropicMessageTokens2AnthropicRequestRequestBodyMessagesContentCacheControl,
} from "@orq-ai/node/models/operations";

let value:
  CountAnthropicMessageTokens2AnthropicRequestRequestBodyMessagesContentCacheControl =
    {
      type: "ephemeral",
    };
```

## Fields

| Field                                                                                                                                                                                                            | Type                                                                                                                                                                                                             | Required                                                                                                                                                                                                         | Description                                                                                                                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ttl`                                                                                                                                                                                                            | [operations.CountAnthropicMessageTokens2AnthropicRequestRequestBodyMessagesContentTtl](../../models/operations/countanthropicmessagetokens2anthropicrequestrequestbodymessagescontentttl.md)                     | :heavy_minus_sign:                                                                                                                                                                                               | Cache lifetime. Defaults to 5m.                                                                                                                                                                                  |
| `type`                                                                                                                                                                                                           | [operations.CountAnthropicMessageTokens2AnthropicRequestRequestBodyMessagesContent25ContentType](../../models/operations/countanthropicmessagetokens2anthropicrequestrequestbodymessagescontent25contenttype.md) | :heavy_check_mark:                                                                                                                                                                                               | Cache control type.                                                                                                                                                                                              |