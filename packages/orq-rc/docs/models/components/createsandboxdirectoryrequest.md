# CreateSandboxDirectoryRequest

## Example Usage

```typescript
import { CreateSandboxDirectoryRequest } from "@orq-ai/node/models/components";

let value: CreateSandboxDirectoryRequest = {
  path: "/usr/X11R6",
};
```

## Fields

| Field                                            | Type                                             | Required                                         | Description                                      |
| ------------------------------------------------ | ------------------------------------------------ | ------------------------------------------------ | ------------------------------------------------ |
| `path`                                           | *string*                                         | :heavy_check_mark:                               | Relative workspace path without parent segments. |