# WriteSandboxFileRawResponse

## Example Usage

```typescript
import { WriteSandboxFileRawResponse } from "@orq-ai/node/models/operations";

let value: WriteSandboxFileRawResponse = {
  headers: {
    "key": [
      "<value 1>",
      "<value 2>",
      "<value 3>",
    ],
  },
  result: {
    path: "/rescue",
    sizeBytes: "<value>",
    isDirectory: false,
    modifiedAt: new Date("2026-08-10T13:35:36.976Z"),
  },
};
```

## Fields

| Field                                                                    | Type                                                                     | Required                                                                 | Description                                                              |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `headers`                                                                | Record<string, *string*[]>                                               | :heavy_check_mark:                                                       | N/A                                                                      |
| `result`                                                                 | [components.SandboxFileInfo](../../models/components/sandboxfileinfo.md) | :heavy_check_mark:                                                       | N/A                                                                      |