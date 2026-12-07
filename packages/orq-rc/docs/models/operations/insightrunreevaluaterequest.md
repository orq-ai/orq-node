# InsightRunReEvaluateRequest

## Example Usage

```typescript
import { InsightRunReEvaluateRequest } from "@orq-ai/node/models/operations";

let value: InsightRunReEvaluateRequest = {
  insightId: "<id>",
  runId: "<id>",
  reEvaluateRunRequest: {},
};
```

## Fields

| Field                                                                              | Type                                                                               | Required                                                                           | Description                                                                        |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `insightId`                                                                        | *string*                                                                           | :heavy_check_mark:                                                                 | N/A                                                                                |
| `runId`                                                                            | *string*                                                                           | :heavy_check_mark:                                                                 | N/A                                                                                |
| `reEvaluateRunRequest`                                                             | [components.ReEvaluateRunRequest](../../models/components/reevaluaterunrequest.md) | :heavy_check_mark:                                                                 | N/A                                                                                |