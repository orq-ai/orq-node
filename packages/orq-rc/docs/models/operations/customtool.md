# CustomTool

A tool the caller executes.

## Example Usage

```typescript
import { CustomTool } from "@orq-ai/node/models/operations";

let value: CustomTool = {
  inputSchema: {},
  name: "<value>",
};
```

## Fields

| Field                                                                        | Type                                                                         | Required                                                                     | Description                                                                  |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `cacheControl`                                                               | [operations.ToolsCacheControl](../../models/operations/toolscachecontrol.md) | :heavy_minus_sign:                                                           | Prompt-cache marker. Placed on the last block whose prefix should be cached. |
| `description`                                                                | *string*                                                                     | :heavy_minus_sign:                                                           | What the tool does.                                                          |
| `inputSchema`                                                                | [operations.InputSchema](../../models/operations/inputschema.md)             | :heavy_check_mark:                                                           | JSON Schema describing the tool arguments.                                   |
| `name`                                                                       | *string*                                                                     | :heavy_check_mark:                                                           | Tool name.                                                                   |