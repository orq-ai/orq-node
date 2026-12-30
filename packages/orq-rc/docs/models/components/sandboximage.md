# SandboxImage

## Example Usage

```typescript
import { SandboxImage } from "@orq-ai/node/models/components";

let value: SandboxImage = {
  id: "<id>",
  isDefault: true,
  cpuMillicores: "<value>",
  memoryBytes: "<value>",
  maxCommandSeconds: 434313,
  maxTransferBytes: 450206,
  concurrentFileAccess: false,
  durableWorkspace: true,
  workspaceLimitBytes: "<value>",
};
```

## Fields

| Field                                                                                                          | Type                                                                                                           | Required                                                                                                       | Description                                                                                                    |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `id`                                                                                                           | *string*                                                                                                       | :heavy_check_mark:                                                                                             | Project-approved identifier to use as image_id when creating a sandbox.                                        |
| `isDefault`                                                                                                    | *boolean*                                                                                                      | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `cpuMillicores`                                                                                                | *string*                                                                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `memoryBytes`                                                                                                  | *string*                                                                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `maxCommandSeconds`                                                                                            | *number*                                                                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `maxTransferBytes`                                                                                             | *number*                                                                                                       | :heavy_check_mark:                                                                                             | Maximum file size for a single transfer. Use binary REST transfers above the inline limit.                     |
| `concurrentFileAccess`                                                                                         | *boolean*                                                                                                      | :heavy_check_mark:                                                                                             | Allows a file operation during a running command.                                                              |
| `durableWorkspace`                                                                                             | *boolean*                                                                                                      | :heavy_check_mark:                                                                                             | Provides a private /workspace volume that retains synced files across worker loss.                             |
| `workspaceLimitBytes`                                                                                          | *string*                                                                                                       | :heavy_check_mark:                                                                                             | Hard /workspace limit shared by uploads and scripts, in bytes. Zero means this image advertises no hard limit. |
| `maxConcurrentCommands`                                                                                        | *number*                                                                                                       | :heavy_minus_sign:                                                                                             | Maximum commands running at once in one sandbox. Defaults to one on older deployments.                         |
| `interactiveCommands`                                                                                          | *boolean*                                                                                                      | :heavy_minus_sign:                                                                                             | Supports live output and writes to stdin.                                                                      |