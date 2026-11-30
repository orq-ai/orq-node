# CountAnthropicMessageTokens2AnthropicCacheControl

Prompt-cache marker. Placed on the last block whose prefix should be cached.

## Example Usage

```typescript
import { CountAnthropicMessageTokens2AnthropicCacheControl } from "@orq-ai/node/models/operations";

let value: CountAnthropicMessageTokens2AnthropicCacheControl = {
  type: "ephemeral",
};
```

## Fields

| Field                                                                                                                                      | Type                                                                                                                                       | Required                                                                                                                                   | Description                                                                                                                                |
| ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `ttl`                                                                                                                                      | [operations.CountAnthropicMessageTokens2AnthropicTtl](../../models/operations/countanthropicmessagetokens2anthropicttl.md)                 | :heavy_minus_sign:                                                                                                                         | Cache lifetime. Defaults to 5m.                                                                                                            |
| `type`                                                                                                                                     | [operations.CountAnthropicMessageTokens2AnthropicRequestType](../../models/operations/countanthropicmessagetokens2anthropicrequesttype.md) | :heavy_check_mark:                                                                                                                         | Cache control type.                                                                                                                        |