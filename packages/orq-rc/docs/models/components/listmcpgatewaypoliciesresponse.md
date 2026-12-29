# ListMcpGatewayPoliciesResponse

## Example Usage

```typescript
import { ListMcpGatewayPoliciesResponse } from "@orq-ai/node/models/components";

let value: ListMcpGatewayPoliciesResponse = {};
```

## Fields

| Field                                                                        | Type                                                                         | Required                                                                     | Description                                                                  |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `object`                                                                     | *string*                                                                     | :heavy_minus_sign:                                                           | Always "list".                                                               |
| `data`                                                                       | [components.McpGatewayPolicy](../../models/components/mcpgatewaypolicy.md)[] | :heavy_minus_sign:                                                           | Policies of the gateway.                                                     |