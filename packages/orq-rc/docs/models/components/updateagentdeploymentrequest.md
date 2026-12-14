# UpdateAgentDeploymentRequest

## Example Usage

```typescript
import { UpdateAgentDeploymentRequest } from "@orq-ai/node/models/components";

let value: UpdateAgentDeploymentRequest = {};
```

## Fields

| Field                                                                                  | Type                                                                                   | Required                                                                               | Description                                                                            |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `displayName`                                                                          | *string*                                                                               | :heavy_minus_sign:                                                                     | N/A                                                                                    |
| `description`                                                                          | *string*                                                                               | :heavy_minus_sign:                                                                     | N/A                                                                                    |
| `agentVersion`                                                                         | *string*                                                                               | :heavy_minus_sign:                                                                     | N/A                                                                                    |
| `status`                                                                               | [components.AgentDeploymentStatus](../../models/components/agentdeploymentstatus.md)   | :heavy_minus_sign:                                                                     | N/A                                                                                    |
| `trigger`                                                                              | [components.AgentDeploymentTrigger](../../models/components/agentdeploymenttrigger.md) | :heavy_minus_sign:                                                                     | N/A                                                                                    |
| `payload`                                                                              | [components.AgentDeploymentPayload](../../models/components/agentdeploymentpayload.md) | :heavy_minus_sign:                                                                     | N/A                                                                                    |
| `budget`                                                                               | [components.AgentDeploymentBudget](../../models/components/agentdeploymentbudget.md)   | :heavy_minus_sign:                                                                     | N/A                                                                                    |
| `limits`                                                                               | [components.AgentDeploymentLimits](../../models/components/agentdeploymentlimits.md)   | :heavy_minus_sign:                                                                     | N/A                                                                                    |
| `metadata`                                                                             | Record<string, *any*>                                                                  | :heavy_minus_sign:                                                                     | N/A                                                                                    |