# CreateMcpGatewayPolicyRequest

## Example Usage

```typescript
import { CreateMcpGatewayPolicyRequest } from "@orq-ai/node/models/components";

let value: CreateMcpGatewayPolicyRequest = {
  displayName: "Jaron91",
  action: "MCP_GATEWAY_POLICY_ACTION_MONITOR",
  condition: "<value>",
};
```

## Fields

| Field                                                                                                                              | Type                                                                                                                               | Required                                                                                                                           | Description                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `displayName`                                                                                                                      | *string*                                                                                                                           | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |
| `description`                                                                                                                      | *string*                                                                                                                           | :heavy_minus_sign:                                                                                                                 | N/A                                                                                                                                |
| `action`                                                                                                                           | [components.McpGatewayPolicyAction](../../models/components/mcpgatewaypolicyaction.md)                                             | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |
| `condition`                                                                                                                        | *string*                                                                                                                           | :heavy_check_mark:                                                                                                                 | CEL expression that decides when the policy matches. It must compile and return a boolean.                                         |
| `conditionConfig`                                                                                                                  | [components.CreateMcpGatewayPolicyRequestConditionConfig](../../models/components/createmcpgatewaypolicyrequestconditionconfig.md) | :heavy_minus_sign:                                                                                                                 | Policy builder state that produced `condition`.                                                                                    |