# PreviewInsightCandidatesRequest

## Example Usage

```typescript
import { PreviewInsightCandidatesRequest } from "@orq-ai/node/models/components";

let value: PreviewInsightCandidatesRequest = {};
```

## Fields

| Field                                                                                                  | Type                                                                                                   | Required                                                                                               | Description                                                                                            |
| ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| `window`                                                                                               | *string*                                                                                               | :heavy_minus_sign:                                                                                     | N/A                                                                                                    |
| `filters`                                                                                              | [components.TraceFilter](../../models/components/tracefilter.md)[]                                     | :heavy_minus_sign:                                                                                     | N/A                                                                                                    |
| `filterOperator`                                                                                       | *string*                                                                                               | :heavy_minus_sign:                                                                                     | N/A                                                                                                    |
| `maxTraces`                                                                                            | *number*                                                                                               | :heavy_minus_sign:                                                                                     | N/A                                                                                                    |
| `models`                                                                                               | [components.InsightModels](../../models/components/insightmodels.md)                                   | :heavy_minus_sign:                                                                                     | Prices the cost estimate and must set chat, embedding and decision models; omit it to get no estimate. |
| `labels`                                                                                               | [components.InsightLabel](../../models/components/insightlabel.md)[]                                   | :heavy_minus_sign:                                                                                     | Prices the decision questions of these labels in the cost estimate.                                    |