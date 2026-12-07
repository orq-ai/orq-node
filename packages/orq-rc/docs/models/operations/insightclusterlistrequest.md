# InsightClusterListRequest

## Example Usage

```typescript
import { InsightClusterListRequest } from "@orq-ai/node/models/operations";

let value: InsightClusterListRequest = {
  insightId: "<id>",
  runId: "<id>",
};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `insightId`                                                                      | *string*                                                                         | :heavy_check_mark:                                                               | N/A                                                                              |
| `runId`                                                                          | *string*                                                                         | :heavy_check_mark:                                                               | N/A                                                                              |
| `dimension`                                                                      | [components.InsightDimension](../../models/components/insightdimension.md)       | :heavy_minus_sign:                                                               | UNSPECIFIED returns all dimensions.                                              |
| `level`                                                                          | [components.InsightClusterLevel](../../models/components/insightclusterlevel.md) | :heavy_minus_sign:                                                               | UNSPECIFIED returns both base and meta clusters.                                 |
| `limit`                                                                          | *number*                                                                         | :heavy_minus_sign:                                                               | N/A                                                                              |
| `startingAfter`                                                                  | *string*                                                                         | :heavy_minus_sign:                                                               | N/A                                                                              |
| `endingBefore`                                                                   | *string*                                                                         | :heavy_minus_sign:                                                               | N/A                                                                              |