# ToolChoiceSpecificTool

## Example Usage

```typescript
import { ToolChoiceSpecificTool } from "@orq-ai/node/models/operations";

let value: ToolChoiceSpecificTool = {
  name: "<value>",
  type: "tool",
};
```

## Fields

| Field                     | Type                      | Required                  | Description               |
| ------------------------- | ------------------------- | ------------------------- | ------------------------- |
| `name`                    | *string*                  | :heavy_check_mark:        | Name of the tool to call. |
| `type`                    | *"tool"*                  | :heavy_check_mark:        | Block type.               |