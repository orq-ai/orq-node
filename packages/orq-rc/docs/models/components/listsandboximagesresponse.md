# ListSandboxImagesResponse

## Example Usage

```typescript
import { ListSandboxImagesResponse } from "@orq-ai/node/models/components";

let value: ListSandboxImagesResponse = {
  data: [
    {
      id: "<id>",
      isDefault: false,
      cpuMillicores: "<value>",
      memoryBytes: "<value>",
    },
  ],
};
```

## Fields

| Field                                                                | Type                                                                 | Required                                                             | Description                                                          |
| -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `data`                                                               | [components.SandboxImage](../../models/components/sandboximage.md)[] | :heavy_check_mark:                                                   | N/A                                                                  |