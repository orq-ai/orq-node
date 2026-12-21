# WriteSandboxFileRequest

## Example Usage

```typescript
import { WriteSandboxFileRequest } from "@orq-ai/node/models/components";

let value: WriteSandboxFileRequest = {
  path: "/usr/ports",
  data: "<value>",
};
```

## Fields

| Field                                                                                   | Type                                                                                    | Required                                                                                | Description                                                                             |
| --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `path`                                                                                  | *string*                                                                                | :heavy_check_mark:                                                                      | Relative workspace path without parent segments.                                        |
| `data`                                                                                  | *string*                                                                                | :heavy_check_mark:                                                                      | Base64-encoded contents, up to 1 MiB decoded. Use an empty string for a zero-byte file. |