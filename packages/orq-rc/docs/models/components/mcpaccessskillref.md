# McpAccessSkillRef

## Example Usage

```typescript
import { McpAccessSkillRef } from "@orq-ai/node/models/components";

let value: McpAccessSkillRef = {
  name: "<value>",
};
```

## Fields

| Field                                                         | Type                                                          | Required                                                      | Description                                                   |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| `serverId`                                                    | *string*                                                      | :heavy_minus_sign:                                            | MCP server the skill comes from. Empty for a workspace skill. |
| `name`                                                        | *string*                                                      | :heavy_check_mark:                                            | Name of the skill.                                            |