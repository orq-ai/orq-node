# UpdateMcpGatewayPolicyRequest

## Example Usage

```typescript
import { UpdateMcpGatewayPolicyRequest } from "@orq-ai/node/models/components";

let value: UpdateMcpGatewayPolicyRequest = {};
```

## Fields

| Field                                                                                  | Type                                                                                   | Required                                                                               | Description                                                                            |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `displayName`                                                                          | *string*                                                                               | :heavy_minus_sign:                                                                     | Name of the policy.                                                                    |
| `description`                                                                          | *string*                                                                               | :heavy_minus_sign:                                                                     | Note about what the policy is for.                                                     |
| `action`                                                                               | [components.McpGatewayPolicyAction](../../models/components/mcpgatewaypolicyaction.md) | :heavy_minus_sign:                                                                     | N/A                                                                                    |
| `condition`                                                                            | *string*                                                                               | :heavy_minus_sign:                                                                     | Replaces the condition. It must compile and return a boolean.                          |