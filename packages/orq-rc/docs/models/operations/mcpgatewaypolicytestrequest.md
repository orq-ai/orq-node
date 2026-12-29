# McpGatewayPolicyTestRequest

## Example Usage

```typescript
import { McpGatewayPolicyTestRequest } from "@orq-ai/node/models/operations";

let value: McpGatewayPolicyTestRequest = {
  gatewayId: "<id>",
  testMcpGatewayPoliciesRequest: {
    caller: {
      kind: "MCP_ACCESS_CALLER_KIND_AGENT",
      id: "<id>",
    },
  },
};
```

## Fields

| Field                                                                                                | Type                                                                                                 | Required                                                                                             | Description                                                                                          |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `gatewayId`                                                                                          | *string*                                                                                             | :heavy_check_mark:                                                                                   | Unique identifier or key of the MCP gateway.                                                         |
| `testMcpGatewayPoliciesRequest`                                                                      | [components.TestMcpGatewayPoliciesRequest](../../models/components/testmcpgatewaypoliciesrequest.md) | :heavy_check_mark:                                                                                   | N/A                                                                                                  |