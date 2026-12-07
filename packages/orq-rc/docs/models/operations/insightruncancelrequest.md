# InsightRunCancelRequest

## Example Usage

```typescript
import { InsightRunCancelRequest } from "@orq-ai/node/models/operations";

let value: InsightRunCancelRequest = {
  insightId: "<id>",
  runId: "<id>",
  cancelRunRequest: {},
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `insightId`                                                                | *string*                                                                   | :heavy_check_mark:                                                         | N/A                                                                        |
| `runId`                                                                    | *string*                                                                   | :heavy_check_mark:                                                         | N/A                                                                        |
| `cancelRunRequest`                                                         | [components.CancelRunRequest](../../models/components/cancelrunrequest.md) | :heavy_check_mark:                                                         | N/A                                                                        |