# GetFileResponse

## Example Usage

```typescript
import { GetFileResponse } from "@orq-ai/node/models/components";

let value: GetFileResponse = {
  file: {
    fileId: "<id>",
    purpose: "FILE_PURPOSE_RETRIEVAL",
    fileName: "example.file",
    bytes: "<value>",
    createdAt: new Date("2027-08-14T19:32:36.904Z"),
    projectId: "<id>",
  },
};
```

## Fields

| Field                                                | Type                                                 | Required                                             | Description                                          |
| ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- |
| `file`                                               | [components.FileT](../../models/components/filet.md) | :heavy_check_mark:                                   | Requested file metadata.                             |