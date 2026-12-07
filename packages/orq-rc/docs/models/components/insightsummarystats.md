# InsightSummaryStats

## Example Usage

```typescript
import { InsightSummaryStats } from "@orq-ai/node/models/components";

let value: InsightSummaryStats = {};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `conversationCount`                                                            | *number*                                                                       | :heavy_minus_sign:                                                             | N/A                                                                            |
| `clusterCount`                                                                 | *number*                                                                       | :heavy_minus_sign:                                                             | N/A                                                                            |
| `passRate`                                                                     | *number*                                                                       | :heavy_minus_sign:                                                             | N/A                                                                            |
| `averageSatisfaction`                                                          | *number*                                                                       | :heavy_minus_sign:                                                             | N/A                                                                            |
| `averageFrustration`                                                           | *number*                                                                       | :heavy_minus_sign:                                                             | N/A                                                                            |
| `concerningCount`                                                              | *number*                                                                       | :heavy_minus_sign:                                                             | N/A                                                                            |
| `signals`                                                                      | [components.InsightSignalStats](../../models/components/insightsignalstats.md) | :heavy_minus_sign:                                                             | Deterministic trace signals aggregated over conversations. Rates are 0-1.      |