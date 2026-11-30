# CountAnthropicMessageTokensToolsCacheControl

Prompt-cache marker. Placed on the last block whose prefix should be cached.

## Example Usage

```typescript
import { CountAnthropicMessageTokensToolsCacheControl } from "@orq-ai/node/models/operations";

let value: CountAnthropicMessageTokensToolsCacheControl = {
  type: "ephemeral",
};
```

## Fields

| Field                                                                                                              | Type                                                                                                               | Required                                                                                                           | Description                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `ttl`                                                                                                              | [operations.CountAnthropicMessageTokensToolsTtl](../../models/operations/countanthropicmessagetokenstoolsttl.md)   | :heavy_minus_sign:                                                                                                 | Cache lifetime. Defaults to 5m.                                                                                    |
| `type`                                                                                                             | [operations.CountAnthropicMessageTokensToolsType](../../models/operations/countanthropicmessagetokenstoolstype.md) | :heavy_check_mark:                                                                                                 | Cache control type.                                                                                                |