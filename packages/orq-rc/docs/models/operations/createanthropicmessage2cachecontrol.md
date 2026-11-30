# CreateAnthropicMessage2CacheControl

Prompt-cache marker. Placed on the last block whose prefix should be cached.

## Example Usage

```typescript
import { CreateAnthropicMessage2CacheControl } from "@orq-ai/node/models/operations";

let value: CreateAnthropicMessage2CacheControl = {
  type: "ephemeral",
};
```

## Fields

| Field                                                                                            | Type                                                                                             | Required                                                                                         | Description                                                                                      |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `ttl`                                                                                            | [operations.CreateAnthropicMessage2Ttl](../../models/operations/createanthropicmessage2ttl.md)   | :heavy_minus_sign:                                                                               | Cache lifetime. Defaults to 5m.                                                                  |
| `type`                                                                                           | [operations.CreateAnthropicMessage2Type](../../models/operations/createanthropicmessage2type.md) | :heavy_check_mark:                                                                               | Cache control type.                                                                              |