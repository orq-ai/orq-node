# McpGatewayPolicyTestMatch

## Example Usage

```typescript
import { McpGatewayPolicyTestMatch } from "@orq-ai/node/models/components";

let value: McpGatewayPolicyTestMatch = {};
```

## Fields

| Field                                                                                            | Type                                                                                             | Required                                                                                         | Description                                                                                      |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `policyId`                                                                                       | *string*                                                                                         | :heavy_minus_sign:                                                                               | Unique identifier of the policy.                                                                 |
| `policyName`                                                                                     | *string*                                                                                         | :heavy_minus_sign:                                                                               | Name of the policy.                                                                              |
| `action`                                                                                         | [components.McpGatewayPolicyAction](../../models/components/mcpgatewaypolicyaction.md)           | :heavy_minus_sign:                                                                               | N/A                                                                                              |
| `outcome`                                                                                        | [components.McpGatewayPolicyTestOutcome](../../models/components/mcpgatewaypolicytestoutcome.md) | :heavy_minus_sign:                                                                               | N/A                                                                                              |
| `error`                                                                                          | *string*                                                                                         | :heavy_minus_sign:                                                                               | Why the condition could not be evaluated. A condition that fails counts as a match.              |