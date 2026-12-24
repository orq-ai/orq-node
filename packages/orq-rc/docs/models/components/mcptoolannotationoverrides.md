# McpToolAnnotationOverrides

Hints that replace the ones claimed by the upstream server; an omitted hint keeps the upstream value.

## Example Usage

```typescript
import { McpToolAnnotationOverrides } from "@orq-ai/node/models/components";

let value: McpToolAnnotationOverrides = {};
```

## Fields

| Field                                                        | Type                                                         | Required                                                     | Description                                                  |
| ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| `readOnly`                                                   | *boolean*                                                    | :heavy_minus_sign:                                           | The tool does not modify state.                              |
| `destructive`                                                | *boolean*                                                    | :heavy_minus_sign:                                           | The tool can perform destructive updates.                    |
| `idempotent`                                                 | *boolean*                                                    | :heavy_minus_sign:                                           | Repeated calls with the same arguments have no extra effect. |
| `openWorld`                                                  | *boolean*                                                    | :heavy_minus_sign:                                           | The tool reaches systems outside its own domain.             |