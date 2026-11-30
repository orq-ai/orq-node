# SystemCacheControl

Prompt-cache marker. Placed on the last block whose prefix should be cached.

## Example Usage

```typescript
import { SystemCacheControl } from "@orq-ai/node/models/operations";

let value: SystemCacheControl = {
  type: "ephemeral",
};
```

## Fields

| Field                                                          | Type                                                           | Required                                                       | Description                                                    |
| -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- |
| `ttl`                                                          | [operations.SystemTtl](../../models/operations/systemttl.md)   | :heavy_minus_sign:                                             | Cache lifetime. Defaults to 5m.                                |
| `type`                                                         | [operations.SystemType](../../models/operations/systemtype.md) | :heavy_check_mark:                                             | Cache control type.                                            |