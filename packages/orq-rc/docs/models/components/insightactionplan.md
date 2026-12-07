# InsightActionPlan

## Example Usage

```typescript
import { InsightActionPlan } from "@orq-ai/node/models/components";

let value: InsightActionPlan = {};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `summary`                                                                      | *string*                                                                       | :heavy_minus_sign:                                                             | N/A                                                                            |
| `findings`                                                                     | [components.InsightFinding](../../models/components/insightfinding.md)[]       | :heavy_minus_sign:                                                             | N/A                                                                            |
| `items`                                                                        | [components.InsightActionItem](../../models/components/insightactionitem.md)[] | :heavy_minus_sign:                                                             | N/A                                                                            |
| `rerunCriteria`                                                                | *string*                                                                       | :heavy_minus_sign:                                                             | N/A                                                                            |
| `datasetImprovements`                                                          | *string*[]                                                                     | :heavy_minus_sign:                                                             | N/A                                                                            |
| `evaluatorImprovements`                                                        | *string*[]                                                                     | :heavy_minus_sign:                                                             | N/A                                                                            |
| `model`                                                                        | *string*                                                                       | :heavy_minus_sign:                                                             | N/A                                                                            |
| `promptHash`                                                                   | *string*                                                                       | :heavy_minus_sign:                                                             | N/A                                                                            |