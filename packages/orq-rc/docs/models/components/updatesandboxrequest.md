# UpdateSandboxRequest

## Example Usage

```typescript
import { UpdateSandboxRequest } from "@orq-ai/node/models/components";

let value: UpdateSandboxRequest = {
  idleTimeoutSeconds: 703719,
  revision: "<value>",
};
```

## Fields

| Field                                              | Type                                               | Required                                           | Description                                        |
| -------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------- |
| `idleTimeoutSeconds`                               | *number*                                           | :heavy_check_mark:                                 | N/A                                                |
| `revision`                                         | *string*                                           | :heavy_check_mark:                                 | Use the revision from the latest sandbox response. |