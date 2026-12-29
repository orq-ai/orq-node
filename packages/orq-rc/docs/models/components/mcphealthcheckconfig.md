# McpHealthCheckConfig

## Example Usage

```typescript
import { McpHealthCheckConfig } from "@orq-ai/node/models/components";

let value: McpHealthCheckConfig = {};
```

## Fields

| Field                                                                                            | Type                                                                                             | Required                                                                                         | Description                                                                                      |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `enabled`                                                                                        | *boolean*                                                                                        | :heavy_minus_sign:                                                                               | Whether the server is checked on a schedule. Defaults to false.                                  |
| `interval`                                                                                       | *string*                                                                                         | :heavy_minus_sign:                                                                               | Time between checks, 5m by default. Intervals below 5m require Enterprise.                       |
| `notifierIds`                                                                                    | *string*[]                                                                                       | :heavy_minus_sign:                                                                               | Workspace notifiers told when the server becomes unhealthy or recovers.                          |
| `recoveryPeriod`                                                                                 | *string*                                                                                         | :heavy_minus_sign:                                                                               | How long an unhealthy server must pass checks before it counts as recovered; empty is 3 minutes. |