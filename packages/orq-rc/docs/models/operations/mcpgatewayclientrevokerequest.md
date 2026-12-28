# McpGatewayClientRevokeRequest

## Example Usage

```typescript
import { McpGatewayClientRevokeRequest } from "@orq-ai/node/models/operations";

let value: McpGatewayClientRevokeRequest = {
  mcpGatewayId: "<id>",
  id: "<id>",
};
```

## Fields

| Field                                                                        | Type                                                                         | Required                                                                     | Description                                                                  |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `mcpGatewayId`                                                               | *string*                                                                     | :heavy_check_mark:                                                           | Unique identifier of the MCP gateway.                                        |
| `id`                                                                         | *string*                                                                     | :heavy_check_mark:                                                           | Unique identifier of the client to revoke, as returned when listing clients. |