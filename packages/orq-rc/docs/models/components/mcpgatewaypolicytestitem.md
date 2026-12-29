# McpGatewayPolicyTestItem

## Example Usage

```typescript
import { McpGatewayPolicyTestItem } from "@orq-ai/node/models/components";

let value: McpGatewayPolicyTestItem = {
  type: "MCP_ACCESS_ITEM_TYPE_TOOL",
  name: "<value>",
};
```

## Fields

| Field                                                                                                   | Type                                                                                                    | Required                                                                                                | Description                                                                                             |
| ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `type`                                                                                                  | [components.McpAccessItemType](../../models/components/mcpaccessitemtype.md)                            | :heavy_check_mark:                                                                                      | N/A                                                                                                     |
| `serverId`                                                                                              | *string*                                                                                                | :heavy_minus_sign:                                                                                      | MCP server the item comes from, or `workspace` for an agent or deployment. Empty for a workspace skill. |
| `name`                                                                                                  | *string*                                                                                                | :heavy_check_mark:                                                                                      | Name of the tool on its server, name of the prompt or skill, or URI of the resource.                    |