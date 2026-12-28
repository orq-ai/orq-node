# GetSandboxLimitsResponse

## Example Usage

```typescript
import { GetSandboxLimitsResponse } from "@orq-ai/node/models/components";

let value: GetSandboxLimitsResponse = {
  maxActive: 756071,
  maxRetained: 22715,
  retentionHours: 349319,
  slidingRetention: true,
  workspaceWide: true,
  maxInlineFileBytes: 559067,
};
```

## Fields

| Field                                                                                                     | Type                                                                                                      | Required                                                                                                  | Description                                                                                               |
| --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `maxActive`                                                                                               | *number*                                                                                                  | :heavy_check_mark:                                                                                        | Configured ceiling for concurrent compute reservations.                                                   |
| `maxRetained`                                                                                             | *number*                                                                                                  | :heavy_check_mark:                                                                                        | Maximum stored sandboxes, including active sandboxes.                                                     |
| `retentionHours`                                                                                          | *number*                                                                                                  | :heavy_check_mark:                                                                                        | N/A                                                                                                       |
| `slidingRetention`                                                                                        | *boolean*                                                                                                 | :heavy_check_mark:                                                                                        | When true, commands, file operations and resumes renew retention. Otherwise retention starts at creation. |
| `workspaceWide`                                                                                           | *boolean*                                                                                                 | :heavy_check_mark:                                                                                        | When true, all projects in the workspace share the quotas.                                                |
| `maxInlineFileBytes`                                                                                      | *number*                                                                                                  | :heavy_check_mark:                                                                                        | N/A                                                                                                       |