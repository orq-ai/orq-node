# RunSandboxCommandRequest

## Example Usage

```typescript
import { RunSandboxCommandRequest } from "@orq-ai/node/models/components";

let value: RunSandboxCommandRequest = {
  idempotencyKey: "<value>",
  argv: [],
};
```

## Fields

| Field                                                                                                              | Type                                                                                                               | Required                                                                                                           | Description                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `idempotencyKey`                                                                                                   | *string*                                                                                                           | :heavy_check_mark:                                                                                                 | N/A                                                                                                                |
| `argv`                                                                                                             | *string*[]                                                                                                         | :heavy_check_mark:                                                                                                 | Program and arguments, up to 8 KiB per argument and 32 KiB total. No implicit shell.                               |
| `timeoutSeconds`                                                                                                   | *number*                                                                                                           | :heavy_minus_sign:                                                                                                 | Defaults to 30 seconds. Check max_command_seconds on the selected image. Use detached execution for long commands. |
| `detached`                                                                                                         | *boolean*                                                                                                          | :heavy_minus_sign:                                                                                                 | N/A                                                                                                                |
| `suspendAfter`                                                                                                     | *boolean*                                                                                                          | :heavy_minus_sign:                                                                                                 | Start suspension as soon as the command finishes.                                                                  |