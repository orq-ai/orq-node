# CreateSandboxDirectoryRequest

## Example Usage

```typescript
import { CreateSandboxDirectoryRequest } from "@orq-ai/node/models/operations";

let value: CreateSandboxDirectoryRequest = {
  sandboxId: "<id>",
  createSandboxDirectoryRequest: {
    path: "/usr/X11R6",
  },
};
```

## Fields

| Field                                                                                                | Type                                                                                                 | Required                                                                                             | Description                                                                                          |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `sandboxId`                                                                                          | *string*                                                                                             | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `createSandboxDirectoryRequest`                                                                      | [components.CreateSandboxDirectoryRequest](../../models/components/createsandboxdirectoryrequest.md) | :heavy_check_mark:                                                                                   | N/A                                                                                                  |