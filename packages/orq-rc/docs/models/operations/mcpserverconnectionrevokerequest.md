# McpServerConnectionRevokeRequest

## Example Usage

```typescript
import { McpServerConnectionRevokeRequest } from "@orq-ai/node/models/operations";

let value: McpServerConnectionRevokeRequest = {
  mcpServerId: "<id>",
  id: "<id>",
};
```

## Fields

| Field                                                                                | Type                                                                                 | Required                                                                             | Description                                                                          |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `mcpServerId`                                                                        | *string*                                                                             | :heavy_check_mark:                                                                   | Unique identifier of the MCP server.                                                 |
| `id`                                                                                 | *string*                                                                             | :heavy_check_mark:                                                                   | Unique identifier of the connection to revoke, as returned when listing connections. |