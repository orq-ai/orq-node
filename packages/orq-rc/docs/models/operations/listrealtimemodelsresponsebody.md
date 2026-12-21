# ListRealtimeModelsResponseBody

Realtime models and their supported protocols.

## Example Usage

```typescript
import { ListRealtimeModelsResponseBody } from "@orq-ai/node/models/operations";

let value: ListRealtimeModelsResponseBody = {
  data: [],
  object: "list",
};
```

## Fields

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `data`                                                                                     | [components.RealtimeModel](../../models/components/realtimemodel.md)[]                     | :heavy_check_mark:                                                                         | Enabled realtime models shared with the caller's project.                                  |
| `object`                                                                                   | [operations.ListRealtimeModelsObject](../../models/operations/listrealtimemodelsobject.md) | :heavy_check_mark:                                                                         | N/A                                                                                        |