# UpdateSandboxRequest

## Example Usage

```typescript
import { UpdateSandboxRequest } from "@orq-ai/node/models/operations";

let value: UpdateSandboxRequest = {
  sandboxId: "<id>",
  updateSandboxRequest: {
    idleTimeoutSeconds: 703719,
    revision: "<value>",
  },
};
```

## Fields

| Field                                                                              | Type                                                                               | Required                                                                           | Description                                                                        |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `sandboxId`                                                                        | *string*                                                                           | :heavy_check_mark:                                                                 | N/A                                                                                |
| `updateSandboxRequest`                                                             | [components.UpdateSandboxRequest](../../models/components/updatesandboxrequest.md) | :heavy_check_mark:                                                                 | N/A                                                                                |