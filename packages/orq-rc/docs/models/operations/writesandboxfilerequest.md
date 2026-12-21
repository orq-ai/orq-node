# WriteSandboxFileRequest

## Example Usage

```typescript
import { WriteSandboxFileRequest } from "@orq-ai/node/models/operations";

let value: WriteSandboxFileRequest = {
  sandboxId: "<id>",
  writeSandboxFileRequest: {
    path: "/usr/ports",
    data: "<value>",
  },
};
```

## Fields

| Field                                                                                    | Type                                                                                     | Required                                                                                 | Description                                                                              |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `sandboxId`                                                                              | *string*                                                                                 | :heavy_check_mark:                                                                       | N/A                                                                                      |
| `writeSandboxFileRequest`                                                                | [components.WriteSandboxFileRequest](../../models/components/writesandboxfilerequest.md) | :heavy_check_mark:                                                                       | N/A                                                                                      |