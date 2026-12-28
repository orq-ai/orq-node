# WriteSandboxFileJsonResponse

## Example Usage

```typescript
import { WriteSandboxFileJsonResponse } from "@orq-ai/node/models/operations";

let value: WriteSandboxFileJsonResponse = {
  headers: {},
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