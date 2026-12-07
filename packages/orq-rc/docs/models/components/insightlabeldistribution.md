# InsightLabelDistribution

## Example Usage

```typescript
import { InsightLabelDistribution } from "@orq-ai/node/models/components";

let value: InsightLabelDistribution = {};
```

## Fields

| Field                                                                                                      | Type                                                                                                       | Required                                                                                                   | Description                                                                                                |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `key`                                                                                                      | *string*                                                                                                   | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |
| `type`                                                                                                     | [components.InsightLabelType](../../models/components/insightlabeltype.md)                                 | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |
| `answered`                                                                                                 | *number*                                                                                                   | :heavy_minus_sign:                                                                                         | Conversations with a valid answer; missing or malformed answers are excluded from every count.             |
| `buckets`                                                                                                  | [components.InsightLabelBucket](../../models/components/insightlabelbucket.md)[]                           | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |
| `clusters`                                                                                                 | [components.InsightLabelClusterDistribution](../../models/components/insightlabelclusterdistribution.md)[] | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |