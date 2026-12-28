# GetSandboxUsageResponse

## Example Usage

```typescript
import { GetSandboxUsageResponse } from "@orq-ai/node/models/components";

let value: GetSandboxUsageResponse = {
  reservedMilliseconds: "<value>",
  activations: "<value>",
  commands: "<value>",
  commandDurationMilliseconds: "<value>",
  commandCpuMilliseconds: "<value>",
  peakCommandMemoryBytes: "<value>",
  bytesRead: "<value>",
  bytesWritten: "<value>",
  cpuMillicores: "<value>",
  memoryBytes: "<value>",
  workspaceLimitBytes: "<value>",
};
```

## Fields

| Field                                                                                                                   | Type                                                                                                                    | Required                                                                                                                | Description                                                                                                             |
| ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `reservedMilliseconds`                                                                                                  | *string*                                                                                                                | :heavy_check_mark:                                                                                                      | Time from reserving compute until release, including startup, idle and checkpoint time. This is not a customer invoice. |
| `activations`                                                                                                           | *string*                                                                                                                | :heavy_check_mark:                                                                                                      | N/A                                                                                                                     |
| `commands`                                                                                                              | *string*                                                                                                                | :heavy_check_mark:                                                                                                      | N/A                                                                                                                     |
| `commandDurationMilliseconds`                                                                                           | *string*                                                                                                                | :heavy_check_mark:                                                                                                      | N/A                                                                                                                     |
| `commandCpuMilliseconds`                                                                                                | *string*                                                                                                                | :heavy_check_mark:                                                                                                      | Guest-reported process CPU time. Use reservations to estimate infrastructure cost.                                      |
| `peakCommandMemoryBytes`                                                                                                | *string*                                                                                                                | :heavy_check_mark:                                                                                                      | Largest guest-reported process RSS across completed commands.                                                           |
| `bytesRead`                                                                                                             | *string*                                                                                                                | :heavy_check_mark:                                                                                                      | N/A                                                                                                                     |
| `bytesWritten`                                                                                                          | *string*                                                                                                                | :heavy_check_mark:                                                                                                      | N/A                                                                                                                     |
| `cpuMillicores`                                                                                                         | *string*                                                                                                                | :heavy_check_mark:                                                                                                      | CPU limit while active. Multiply by reserved_milliseconds and divide by 1000000 to obtain reserved vCPU seconds.        |
| `memoryBytes`                                                                                                           | *string*                                                                                                                | :heavy_check_mark:                                                                                                      | Memory limit while active.                                                                                              |
| `workspaceLimitBytes`                                                                                                   | *string*                                                                                                                | :heavy_check_mark:                                                                                                      | Hard /workspace limit in bytes for this sandbox. Zero means no hard limit is advertised.                                |