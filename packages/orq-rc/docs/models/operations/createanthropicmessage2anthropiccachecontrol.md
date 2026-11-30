# CreateAnthropicMessage2AnthropicCacheControl

Prompt-cache marker. Placed on the last block whose prefix should be cached.

## Example Usage

```typescript
import { CreateAnthropicMessage2AnthropicCacheControl } from "@orq-ai/node/models/operations";

let value: CreateAnthropicMessage2AnthropicCacheControl = {
  type: "ephemeral",
};
```

## Fields

| Field                                                                                                                            | Type                                                                                                                             | Required                                                                                                                         | Description                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `ttl`                                                                                                                            | [operations.CreateAnthropicMessage2AnthropicTtl](../../models/operations/createanthropicmessage2anthropicttl.md)                 | :heavy_minus_sign:                                                                                                               | Cache lifetime. Defaults to 5m.                                                                                                  |
| `type`                                                                                                                           | [operations.CreateAnthropicMessage2AnthropicRequestType](../../models/operations/createanthropicmessage2anthropicrequesttype.md) | :heavy_check_mark:                                                                                                               | Cache control type.                                                                                                              |