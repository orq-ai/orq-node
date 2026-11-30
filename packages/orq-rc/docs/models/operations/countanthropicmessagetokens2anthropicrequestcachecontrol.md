# CountAnthropicMessageTokens2AnthropicRequestCacheControl

Prompt-cache marker. Placed on the last block whose prefix should be cached.

## Example Usage

```typescript
import { CountAnthropicMessageTokens2AnthropicRequestCacheControl } from "@orq-ai/node/models/operations";

let value: CountAnthropicMessageTokens2AnthropicRequestCacheControl = {
  type: "ephemeral",
};
```

## Fields

| Field                                                                                                                                                                                          | Type                                                                                                                                                                                           | Required                                                                                                                                                                                       | Description                                                                                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ttl`                                                                                                                                                                                          | [operations.CountAnthropicMessageTokens2AnthropicRequestTtl](../../models/operations/countanthropicmessagetokens2anthropicrequestttl.md)                                                       | :heavy_minus_sign:                                                                                                                                                                             | Cache lifetime. Defaults to 5m.                                                                                                                                                                |
| `type`                                                                                                                                                                                         | [operations.CountAnthropicMessageTokens2AnthropicRequestRequestBodyMessagesContentType](../../models/operations/countanthropicmessagetokens2anthropicrequestrequestbodymessagescontenttype.md) | :heavy_check_mark:                                                                                                                                                                             | Cache control type.                                                                                                                                                                            |