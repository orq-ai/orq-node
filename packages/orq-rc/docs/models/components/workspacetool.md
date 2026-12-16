# WorkspaceTool

The agent or deployment the tool runs, when it comes from the workspace instead of an upstream server.

## Example Usage

```typescript
import { WorkspaceTool } from "@orq-ai/node/models/components";

let value: WorkspaceTool = {
  type: "MCP_WORKSPACE_TOOL_TYPE_AGENT",
  id: "<id>",
};
```

## Fields

| Field                                                                              | Type                                                                               | Required                                                                           | Description                                                                        |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `type`                                                                             | [components.McpWorkspaceToolType](../../models/components/mcpworkspacetooltype.md) | :heavy_check_mark:                                                                 | N/A                                                                                |
| `id`                                                                               | *string*                                                                           | :heavy_check_mark:                                                                 | ID of the agent or deployment. Its latest version always runs.                     |
| `key`                                                                              | *string*                                                                           | :heavy_minus_sign:                                                                 | Key of the agent or deployment when it was added.                                  |