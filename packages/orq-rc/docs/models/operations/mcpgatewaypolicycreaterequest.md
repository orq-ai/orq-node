# McpGatewayPolicyCreateRequest

## Example Usage

```typescript
import { McpGatewayPolicyCreateRequest } from "@orq-ai/node/models/operations";

let value: McpGatewayPolicyCreateRequest = {
  gatewayId: "<id>",
  createMcpGatewayPolicyRequest: {
    displayName: "Shanel38",
    action: "MCP_GATEWAY_POLICY_ACTION_MONITOR",
    condition: "<value>",
  },
};
```

## Fields

| Field                                                                                                | Type                                                                                                 | Required                                                                                             | Description                                                                                          |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `gatewayId`                                                                                          | *string*                                                                                             | :heavy_check_mark:                                                                                   | Unique identifier of the MCP gateway.                                                                |
| `createMcpGatewayPolicyRequest`                                                                      | [components.CreateMcpGatewayPolicyRequest](../../models/components/createmcpgatewaypolicyrequest.md) | :heavy_check_mark:                                                                                   | N/A                                                                                                  |