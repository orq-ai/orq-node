# McpGatewayClient

An MCP client that a user approved to reach one gateway through OAuth.

## Example Usage

```typescript
import { McpGatewayClient } from "@orq-ai/node/models/components";

let value: McpGatewayClient = {};
```

## Fields

| Field                                                       | Type                                                        | Required                                                    | Description                                                 |
| ----------------------------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------- |
| `id`                                                        | *string*                                                    | :heavy_minus_sign:                                          | Unique identifier of the client on the gateway.             |
| `mcpGatewayId`                                              | *string*                                                    | :heavy_minus_sign:                                          | MCP gateway the client can reach.                           |
| `clientId`                                                  | *string*                                                    | :heavy_minus_sign:                                          | OAuth client ID the MCP client signed in with.              |
| `clientName`                                                | *string*                                                    | :heavy_minus_sign:                                          | Name the MCP client registered with, such as `Claude Code`. |
| `authorizedBy`                                              | *string*                                                    | :heavy_minus_sign:                                          | Email of the user who approved the client.                  |
| `createdById`                                               | *string*                                                    | :heavy_minus_sign:                                          | User ID of the user who approved the client.                |
| `scope`                                                     | *string*[]                                                  | :heavy_minus_sign:                                          | OAuth scopes granted to the client.                         |
| `authorizedAt`                                              | *string*                                                    | :heavy_minus_sign:                                          | Time when the user approved the client, in RFC 3339 format. |
| `projectId`                                                 | *string*                                                    | :heavy_minus_sign:                                          | Project that the client's usage is attributed to.           |