# McpToolAnnotations

Hints claimed by the upstream server; the gateway does not enforce them.

## Example Usage

```typescript
import { McpToolAnnotations } from "@orq-ai/node/models/components";

let value: McpToolAnnotations = {};
```

## Fields

| Field                                                                                                  | Type                                                                                                   | Required                                                                                               | Description                                                                                            |
| ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| `readOnly`                                                                                             | *boolean*                                                                                              | :heavy_minus_sign:                                                                                     | The tool does not modify state.                                                                        |
| `destructive`                                                                                          | *boolean*                                                                                              | :heavy_minus_sign:                                                                                     | The tool can perform destructive updates; unset when no hint was sent, which MCP reads as true.        |
| `idempotent`                                                                                           | *boolean*                                                                                              | :heavy_minus_sign:                                                                                     | Repeated calls with the same arguments have no extra effect.                                           |
| `openWorld`                                                                                            | *boolean*                                                                                              | :heavy_minus_sign:                                                                                     | The tool reaches systems outside its own domain; unset when no hint was sent, which MCP reads as true. |
| `title`                                                                                                | *string*                                                                                               | :heavy_minus_sign:                                                                                     | Display name sent in the tool's annotations.                                                           |