# SpecificTool

## Example Usage

```typescript
import { SpecificTool } from "@orq-ai/node/models/operations";

let value: SpecificTool = {
  name: "<value>",
  type: "tool",
};
```

## Fields

| Field                     | Type                      | Required                  | Description               |
| ------------------------- | ------------------------- | ------------------------- | ------------------------- |
| `name`                    | *string*                  | :heavy_check_mark:        | Name of the tool to call. |
| `type`                    | *"tool"*                  | :heavy_check_mark:        | Block type.               |