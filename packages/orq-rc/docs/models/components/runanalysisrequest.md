# RunAnalysisRequest

## Example Usage

```typescript
import { RunAnalysisRequest } from "@orq-ai/node/models/components";

let value: RunAnalysisRequest = {};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `timeRange`                                                                | [components.InsightTimeRange](../../models/components/insighttimerange.md) | :heavy_minus_sign:                                                         | When omitted, the configured rolling window is used.                       |