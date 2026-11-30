# CountAnthropicMessageTokens2CacheControl

Prompt-cache marker. Placed on the last block whose prefix should be cached.

## Example Usage

```typescript
import { CountAnthropicMessageTokens2CacheControl } from "@orq-ai/node/models/operations";

let value: CountAnthropicMessageTokens2CacheControl = {
  type: "ephemeral",
};
```

## Fields

| Field                                                                                                      | Type                                                                                                       | Required                                                                                                   | Description                                                                                                |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `ttl`                                                                                                      | [operations.CountAnthropicMessageTokens2Ttl](../../models/operations/countanthropicmessagetokens2ttl.md)   | :heavy_minus_sign:                                                                                         | Cache lifetime. Defaults to 5m.                                                                            |
| `type`                                                                                                     | [operations.CountAnthropicMessageTokens2Type](../../models/operations/countanthropicmessagetokens2type.md) | :heavy_check_mark:                                                                                         | Cache control type.                                                                                        |