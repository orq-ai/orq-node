# ListMcpGatewayClientsResponse

## Example Usage

```typescript
import { ListMcpGatewayClientsResponse } from "@orq-ai/node/models/components";

let value: ListMcpGatewayClientsResponse = {};
```

## Fields

| Field                                                                        | Type                                                                         | Required                                                                     | Description                                                                  |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `object`                                                                     | *string*                                                                     | :heavy_minus_sign:                                                           | Always "list".                                                               |
| `data`                                                                       | [components.McpGatewayClient](../../models/components/mcpgatewayclient.md)[] | :heavy_minus_sign:                                                           | Clients on the current page.                                                 |
| `hasMore`                                                                    | *boolean*                                                                    | :heavy_minus_sign:                                                           | Whether further items exist beyond this page.                                |