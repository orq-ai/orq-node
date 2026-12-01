# AgentDeploymentPausedReason

## Example Usage

```typescript
import { AgentDeploymentPausedReason } from "@orq-ai/node/models/components";

let value: AgentDeploymentPausedReason = {};
```

## Fields

| Field                                                                                         | Type                                                                                          | Required                                                                                      | Description                                                                                   |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `type`                                                                                        | [components.AgentDeploymentPauseType](../../models/components/agentdeploymentpausetype.md)    | :heavy_minus_sign:                                                                            | N/A                                                                                           |
| `error`                                                                                       | [components.AgentDeploymentError](../../models/components/agentdeploymenterror.md)            | :heavy_minus_sign:                                                                            | Null unless the deployment was paused by a failure.                                           |
| `at`                                                                                          | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_minus_sign:                                                                            | N/A                                                                                           |