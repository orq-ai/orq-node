# RunSandboxCommandRequest

## Example Usage

```typescript
import { RunSandboxCommandRequest } from "@orq-ai/node/models/operations";

let value: RunSandboxCommandRequest = {
  sandboxId: "<id>",
  runSandboxCommandRequest: {
    idempotencyKey: "<value>",
    argv: [],
  },
};
```

## Fields

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `sandboxId`                                                                                | *string*                                                                                   | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `runSandboxCommandRequest`                                                                 | [components.RunSandboxCommandRequest](../../models/components/runsandboxcommandrequest.md) | :heavy_check_mark:                                                                         | N/A                                                                                        |