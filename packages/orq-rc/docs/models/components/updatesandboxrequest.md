# UpdateSandboxRequest

## Example Usage

```typescript
import { UpdateSandboxRequest } from "@orq-ai/node/models/components";

let value: UpdateSandboxRequest = {
  revision: "<value>",
};
```

## Fields

| Field                                                                                                                     | Type                                                                                                                      | Required                                                                                                                  | Description                                                                                                               |
| ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `idleTimeoutSeconds`                                                                                                      | *number*                                                                                                                  | :heavy_minus_sign:                                                                                                        | N/A                                                                                                                       |
| `revision`                                                                                                                | *string*                                                                                                                  | :heavy_check_mark:                                                                                                        | Use the revision from the latest sandbox response.                                                                        |
| `imageId`                                                                                                                 | *string*                                                                                                                  | :heavy_minus_sign:                                                                                                        | Approved image with the same durable workspace class and disk size. Switching images discards changes outside /workspace. |