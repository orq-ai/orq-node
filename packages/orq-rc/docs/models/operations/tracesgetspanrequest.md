# TracesGetSpanRequest

## Example Usage

```typescript
import { TracesGetSpanRequest } from "@orq-ai/node/models/operations";

let value: TracesGetSpanRequest = {
  traceId: "<id>",
  spanId: "<id>",
};
```

## Fields

| Field                                                                | Type                                                                 | Required                                                             | Description                                                          |
| -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `traceId`                                                            | *string*                                                             | :heavy_check_mark:                                                   | The ID of the trace that contains the span.                          |
| `spanId`                                                             | *string*                                                             | :heavy_check_mark:                                                   | The ID of the span within the trace.                                 |
| `allAccessibleProjects`                                              | *boolean*                                                            | :heavy_minus_sign:                                                   | Spans every project the caller belongs to instead of the active one. |