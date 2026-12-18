# McpGatewayPolicyUpdateRequest

## Example Usage

```typescript
import { McpGatewayPolicyUpdateRequest } from "@orq-ai/node/models/operations";

let value: McpGatewayPolicyUpdateRequest = {
  gatewayId: "<id>",
  id: "<id>",
  updateMcpGatewayPolicyRequest: {},
};
```

## Fields

| Field                                                                                                | Type                                                                                                 | Required                                                                                             | Description                                                                                          |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `gatewayId`                                                                                          | *string*                                                                                             | :heavy_check_mark:                                                                                   | Unique identifier of the MCP gateway.                                                                |
| `id`                                                                                                 | *string*                                                                                             | :heavy_check_mark:                                                                                   | Unique identifier of the policy.                                                                     |
| `updateMcpGatewayPolicyRequest`                                                                      | [components.UpdateMcpGatewayPolicyRequest](../../models/components/updatemcpgatewaypolicyrequest.md) | :heavy_check_mark:                                                                                   | N/A                                                                                                  |