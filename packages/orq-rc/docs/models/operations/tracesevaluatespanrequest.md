# TracesEvaluateSpanRequest

## Example Usage

```typescript
import { TracesEvaluateSpanRequest } from "@orq-ai/node/models/operations";

let value: TracesEvaluateSpanRequest = {
  traceId: "<id>",
  spanId: "<id>",
  evaluateSpanRequest: {},
};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `traceId`                                                                        | *string*                                                                         | :heavy_check_mark:                                                               | N/A                                                                              |
| `spanId`                                                                         | *string*                                                                         | :heavy_check_mark:                                                               | N/A                                                                              |
| `evaluateSpanRequest`                                                            | [components.EvaluateSpanRequest](../../models/components/evaluatespanrequest.md) | :heavy_check_mark:                                                               | N/A                                                                              |