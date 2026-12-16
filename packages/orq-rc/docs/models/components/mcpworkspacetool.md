# McpWorkspaceTool

An agent or deployment a gateway serves as an MCP tool. Anyone who can use the gateway can run it.

## Example Usage

```typescript
import { McpWorkspaceTool } from "@orq-ai/node/models/components";

let value: McpWorkspaceTool = {
  type: "MCP_WORKSPACE_TOOL_TYPE_DEPLOYMENT",
  id: "<id>",
};
```

## Fields

| Field                                                                              | Type                                                                               | Required                                                                           | Description                                                                        |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `type`                                                                             | [components.McpWorkspaceToolType](../../models/components/mcpworkspacetooltype.md) | :heavy_check_mark:                                                                 | N/A                                                                                |
| `id`                                                                               | *string*                                                                           | :heavy_check_mark:                                                                 | ID of the agent or deployment. Its latest version always runs.                     |
| `key`                                                                              | *string*                                                                           | :heavy_minus_sign:                                                                 | Key of the agent or deployment when it was added.                                  |