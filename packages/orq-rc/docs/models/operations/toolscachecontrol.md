# ToolsCacheControl

Prompt-cache marker. Placed on the last block whose prefix should be cached.

## Example Usage

```typescript
import { ToolsCacheControl } from "@orq-ai/node/models/operations";

let value: ToolsCacheControl = {
  type: "ephemeral",
};
```

## Fields

| Field                                                        | Type                                                         | Required                                                     | Description                                                  |
| ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| `ttl`                                                        | [operations.ToolsTtl](../../models/operations/toolsttl.md)   | :heavy_minus_sign:                                           | Cache lifetime. Defaults to 5m.                              |
| `type`                                                       | [operations.ToolsType](../../models/operations/toolstype.md) | :heavy_check_mark:                                           | Cache control type.                                          |