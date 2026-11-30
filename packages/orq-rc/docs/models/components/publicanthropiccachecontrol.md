# PublicAnthropicCacheControl

## Example Usage

```typescript
import { PublicAnthropicCacheControl } from "@orq-ai/node/models/components";

let value: PublicAnthropicCacheControl = {
  type: "ephemeral",
};
```

## Fields

| Field                                                                                                    | Type                                                                                                     | Required                                                                                                 | Description                                                                                              |
| -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `ttl`                                                                                                    | [components.Ttl](../../models/components/ttl.md)                                                         | :heavy_minus_sign:                                                                                       | Cache lifetime. Defaults to 5m.                                                                          |
| `type`                                                                                                   | [components.PublicAnthropicCacheControlType](../../models/components/publicanthropiccachecontroltype.md) | :heavy_check_mark:                                                                                       | Cache control type.                                                                                      |