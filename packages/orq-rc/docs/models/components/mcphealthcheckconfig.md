# McpHealthCheckConfig

## Example Usage

```typescript
import { McpHealthCheckConfig } from "@orq-ai/node/models/components";

let value: McpHealthCheckConfig = {};
```

## Fields

| Field                                                                                            | Type                                                                                             | Required                                                                                         | Description                                                                                      |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `enabled`                                                                                        | *boolean*                                                                                        | :heavy_minus_sign:                                                                               | N/A                                                                                              |
| `interval`                                                                                       | *string*                                                                                         | :heavy_minus_sign:                                                                               | Defaults to 5m. Intervals below 5m require Enterprise.                                           |
| `minInterval`                                                                                    | *string*                                                                                         | :heavy_minus_sign:                                                                               | N/A                                                                                              |
| `defaultInterval`                                                                                | *string*                                                                                         | :heavy_minus_sign:                                                                               | N/A                                                                                              |
| `notifierIds`                                                                                    | *string*[]                                                                                       | :heavy_minus_sign:                                                                               | Workspace notifiers told when the server becomes unhealthy or recovers.                          |
| `recoveryPeriod`                                                                                 | *string*                                                                                         | :heavy_minus_sign:                                                                               | How long an unhealthy server must pass checks before it counts as recovered; empty is 3 minutes. |