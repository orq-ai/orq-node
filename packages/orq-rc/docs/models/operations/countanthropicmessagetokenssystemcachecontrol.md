# CountAnthropicMessageTokensSystemCacheControl

Prompt-cache marker. Placed on the last block whose prefix should be cached.

## Example Usage

```typescript
import { CountAnthropicMessageTokensSystemCacheControl } from "@orq-ai/node/models/operations";

let value: CountAnthropicMessageTokensSystemCacheControl = {
  type: "ephemeral",
};
```

## Fields

| Field                                                                                                                | Type                                                                                                                 | Required                                                                                                             | Description                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `ttl`                                                                                                                | [operations.CountAnthropicMessageTokensSystemTtl](../../models/operations/countanthropicmessagetokenssystemttl.md)   | :heavy_minus_sign:                                                                                                   | Cache lifetime. Defaults to 5m.                                                                                      |
| `type`                                                                                                               | [operations.CountAnthropicMessageTokensSystemType](../../models/operations/countanthropicmessagetokenssystemtype.md) | :heavy_check_mark:                                                                                                   | Cache control type.                                                                                                  |