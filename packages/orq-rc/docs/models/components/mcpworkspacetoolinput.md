# McpWorkspaceToolInput

An agent or deployment a gateway serves as an MCP tool. Anyone who can use the gateway can run it.

## Example Usage

```typescript
import { McpWorkspaceToolInput } from "@orq-ai/node/models/components";

let value: McpWorkspaceToolInput = {
  type: "MCP_WORKSPACE_TOOL_TYPE_DEPLOYMENT",
  id: "<id>",
};
```

## Fields

| Field                                                                              | Type                                                                               | Required                                                                           | Description                                                                        |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `type`                                                                             | [components.McpWorkspaceToolType](../../models/components/mcpworkspacetooltype.md) | :heavy_check_mark:                                                                 | N/A                                                                                |
| `id`                                                                               | *string*                                                                           | :heavy_check_mark:                                                                 | ID of the agent or deployment. Its latest version always runs.                     |