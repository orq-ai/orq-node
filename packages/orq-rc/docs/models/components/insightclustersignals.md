# InsightClusterSignals

## Example Usage

```typescript
import { InsightClusterSignals } from "@orq-ai/node/models/components";

let value: InsightClusterSignals = {};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `clusterId`                                                                    | *string*                                                                       | :heavy_minus_sign:                                                             | N/A                                                                            |
| `dimension`                                                                    | [components.InsightDimension](../../models/components/insightdimension.md)     | :heavy_minus_sign:                                                             | N/A                                                                            |
| `signals`                                                                      | [components.InsightSignalStats](../../models/components/insightsignalstats.md) | :heavy_minus_sign:                                                             | Deterministic trace signals aggregated over conversations. Rates are 0-1.      |