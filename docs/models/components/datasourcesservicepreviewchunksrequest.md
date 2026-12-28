# DatasourcesServicePreviewChunksRequest

## Example Usage

```typescript
import { DatasourcesServicePreviewChunksRequest } from "@orq-ai/node/models/components";

let value: DatasourcesServicePreviewChunksRequest = {
  fileId: "<id>",
};
```

## Fields

| Field                                                                                        | Type                                                                                         | Required                                                                                     | Description                                                                                  |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `fileId`                                                                                     | *string*                                                                                     | :heavy_check_mark:                                                                           | The `file_id` of a file in the Files API (`/v2/files`).                                      |
| `chunkingOptions`                                                                            | [components.DatasourceChunkingOptions](../../models/components/datasourcechunkingoptions.md) | :heavy_minus_sign:                                                                           | N/A                                                                                          |