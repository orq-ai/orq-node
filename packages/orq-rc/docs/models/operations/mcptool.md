# MCPTool

Select an MCP server and optionally a specific tool.

## Example Usage

```typescript
import { MCPTool } from "@orq-ai/node/models/operations";

let value: MCPTool = {
  serverLabel: "<value>",
  type: "mcp",
};
```

## Fields

| Field                                                                                                                            | Type                                                                                                                             | Required                                                                                                                         | Description                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `name`                                                                                                                           | *string*                                                                                                                         | :heavy_minus_sign:                                                                                                               | Name of the tool to call on this server.                                                                                         |
| `serverLabel`                                                                                                                    | *string*                                                                                                                         | :heavy_check_mark:                                                                                                               | Label of the MCP server.                                                                                                         |
| `type`                                                                                                                           | [operations.CreateRouterResponseToolChoiceResponsesType](../../models/operations/createrouterresponsetoolchoiceresponsestype.md) | :heavy_check_mark:                                                                                                               | N/A                                                                                                                              |