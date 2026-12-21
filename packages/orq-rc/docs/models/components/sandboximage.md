# SandboxImage

## Example Usage

```typescript
import { SandboxImage } from "@orq-ai/node/models/components";

let value: SandboxImage = {
  id: "<id>",
  isDefault: true,
  cpuMillicores: "<value>",
  memoryBytes: "<value>",
};
```

## Fields

| Field                                                                   | Type                                                                    | Required                                                                | Description                                                             |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `id`                                                                    | *string*                                                                | :heavy_check_mark:                                                      | Project-approved identifier to use as image_id when creating a sandbox. |
| `isDefault`                                                             | *boolean*                                                               | :heavy_check_mark:                                                      | N/A                                                                     |
| `cpuMillicores`                                                         | *string*                                                                | :heavy_check_mark:                                                      | N/A                                                                     |
| `memoryBytes`                                                           | *string*                                                                | :heavy_check_mark:                                                      | N/A                                                                     |