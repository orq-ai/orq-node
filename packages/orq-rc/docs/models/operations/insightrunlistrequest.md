# InsightRunListRequest

## Example Usage

```typescript
import { InsightRunListRequest } from "@orq-ai/node/models/operations";

let value: InsightRunListRequest = {
  insightId: "<id>",
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `insightId`                                                                | *string*                                                                   | :heavy_check_mark:                                                         | N/A                                                                        |
| `status`                                                                   | [components.InsightRunStatus](../../models/components/insightrunstatus.md) | :heavy_minus_sign:                                                         | N/A                                                                        |
| `limit`                                                                    | *number*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |
| `startingAfter`                                                            | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |
| `endingBefore`                                                             | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |
| `query`                                                                    | *string*                                                                   | :heavy_minus_sign:                                                         | N/A                                                                        |