# InsightReEvaluationResult

## Example Usage

```typescript
import { InsightReEvaluationResult } from "@orq-ai/node/models/components";

let value: InsightReEvaluationResult = {};
```

## Fields

| Field                                                                                                                                    | Type                                                                                                                                     | Required                                                                                                                                 | Description                                                                                                                              |
| ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `quality`                                                                                                                                | [components.InsightQuality](../../models/components/insightquality.md)                                                                   | :heavy_minus_sign:                                                                                                                       | N/A                                                                                                                                      |
| `reusedExisting`                                                                                                                         | *boolean*                                                                                                                                | :heavy_minus_sign:                                                                                                                       | True when the same run, dimension, model, and version had already been<br/> evaluated and the existing append-only quality row was returned. |