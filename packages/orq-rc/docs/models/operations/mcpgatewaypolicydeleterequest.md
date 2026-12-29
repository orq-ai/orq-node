# McpGatewayPolicyDeleteRequest

## Example Usage

```typescript
import { McpGatewayPolicyDeleteRequest } from "@orq-ai/node/models/operations";

let value: McpGatewayPolicyDeleteRequest = {
  gatewayId: "<id>",
  id: "<id>",
};
```

## Fields

| Field                                        | Type                                         | Required                                     | Description                                  |
| -------------------------------------------- | -------------------------------------------- | -------------------------------------------- | -------------------------------------------- |
| `gatewayId`                                  | *string*                                     | :heavy_check_mark:                           | Unique identifier or key of the MCP gateway. |
| `id`                                         | *string*                                     | :heavy_check_mark:                           | Unique identifier of the policy.             |