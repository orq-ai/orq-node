# DatasourceChunkingOptions

## Example Usage

```typescript
import { DatasourceChunkingOptions } from "@orq-ai/node/models/components";

let value: DatasourceChunkingOptions = {};
```

## Fields

| Field                                                                                                                                                   | Type                                                                                                                                                    | Required                                                                                                                                                | Description                                                                                                                                             |
| ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `chunkingConfiguration`                                                                                                                                 | *components.ChunkingConfiguration*                                                                                                                      | :heavy_minus_sign:                                                                                                                                      | Omitting this configuration selects the legacy `default` strategy. It splits each page into chunks of up to 500 characters with a 50-character overlap. |
| `chunkingCleanupOptions`                                                                                                                                | [components.ChunkingCleanupOptions](../../models/components/chunkingcleanupoptions.md)                                                                  | :heavy_minus_sign:                                                                                                                                      | N/A                                                                                                                                                     |