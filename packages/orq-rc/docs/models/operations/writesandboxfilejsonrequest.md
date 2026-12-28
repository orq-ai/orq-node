# WriteSandboxFileJsonRequest

## Example Usage

```typescript
import { WriteSandboxFileJsonRequest } from "@orq-ai/node/models/operations";

let value: WriteSandboxFileJsonRequest = {
  sandboxId: "<id>",
  writeSandboxFileRequest: {
    path: "/opt/sbin",
    data: "<value>",
  },
};
```

## Fields

| Field                                                                                    | Type                                                                                     | Required                                                                                 | Description                                                                              |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `sandboxId`                                                                              | *string*                                                                                 | :heavy_check_mark:                                                                       | N/A                                                                                      |
| `path`                                                                                   | *string*                                                                                 | :heavy_minus_sign:                                                                       | Required for binary transfers. For JSON, set path in the request body.                   |
| `writeSandboxFileRequest`                                                                | [components.WriteSandboxFileRequest](../../models/components/writesandboxfilerequest.md) | :heavy_check_mark:                                                                       | N/A                                                                                      |