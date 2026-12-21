# CreateSandboxRequest

## Example Usage

```typescript
import { CreateSandboxRequest } from "@orq-ai/node/models/components";

let value: CreateSandboxRequest = {
  projectId: "<id>",
  idempotencyKey: "<value>",
};
```

## Fields

| Field                                                                                                                   | Type                                                                                                                    | Required                                                                                                                | Description                                                                                                             |
| ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `projectId`                                                                                                             | *string*                                                                                                                | :heavy_check_mark:                                                                                                      | N/A                                                                                                                     |
| `idempotencyKey`                                                                                                        | *string*                                                                                                                | :heavy_check_mark:                                                                                                      | N/A                                                                                                                     |
| `idleTimeoutSeconds`                                                                                                    | *number*                                                                                                                | :heavy_minus_sign:                                                                                                      | Defaults to 300. Retention is set separately by the operator.                                                           |
| `imageId`                                                                                                               | *string*                                                                                                                | :heavy_minus_sign:                                                                                                      | An ID from GET /v3/sandboxes/images for this project. Omit to use its default. Registry URLs and tags are not accepted. |