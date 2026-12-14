# CreateAgentDeploymentRequest

## Example Usage

```typescript
import { CreateAgentDeploymentRequest } from "@orq-ai/node/models/components";

let value: CreateAgentDeploymentRequest = {};
```

## Fields

| Field                                                                                  | Type                                                                                   | Required                                                                               | Description                                                                            |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `agentVersion`                                                                         | *string*                                                                               | :heavy_minus_sign:                                                                     | N/A                                                                                    |
| `displayName`                                                                          | *string*                                                                               | :heavy_minus_sign:                                                                     | N/A                                                                                    |
| `description`                                                                          | *string*                                                                               | :heavy_minus_sign:                                                                     | N/A                                                                                    |
| `trigger`                                                                              | [components.AgentDeploymentTrigger](../../models/components/agentdeploymenttrigger.md) | :heavy_minus_sign:                                                                     | N/A                                                                                    |
| `payload`                                                                              | [components.AgentDeploymentPayload](../../models/components/agentdeploymentpayload.md) | :heavy_minus_sign:                                                                     | N/A                                                                                    |
| `budget`                                                                               | [components.AgentDeploymentBudget](../../models/components/agentdeploymentbudget.md)   | :heavy_minus_sign:                                                                     | N/A                                                                                    |
| `limits`                                                                               | [components.AgentDeploymentLimits](../../models/components/agentdeploymentlimits.md)   | :heavy_minus_sign:                                                                     | N/A                                                                                    |
| `metadata`                                                                             | Record<string, *any*>                                                                  | :heavy_minus_sign:                                                                     | N/A                                                                                    |
| `status`                                                                               | [components.AgentDeploymentStatus](../../models/components/agentdeploymentstatus.md)   | :heavy_minus_sign:                                                                     | N/A                                                                                    |
| `key`                                                                                  | *string*                                                                               | :heavy_minus_sign:                                                                     | Defaults to one derived from display_name.                                             |