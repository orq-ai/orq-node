# InsightLabel

## Example Usage

```typescript
import { InsightLabel } from "@orq-ai/node/models/components";

let value: InsightLabel = {};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `key`                                                                            | *string*                                                                         | :heavy_minus_sign:                                                               | The keys passed and failure_mode are reserved by the built-in annotation.        |
| `type`                                                                           | [components.InsightLabelType](../../models/components/insightlabeltype.md)       | :heavy_minus_sign:                                                               | N/A                                                                              |
| `instructions`                                                                   | *string*                                                                         | :heavy_minus_sign:                                                               | N/A                                                                              |
| `trueDescription`                                                                | *string*                                                                         | :heavy_minus_sign:                                                               | Noul labels only.                                                                |
| `falseDescription`                                                               | *string*                                                                         | :heavy_minus_sign:                                                               | Noul labels only.                                                                |
| `options`                                                                        | [components.InsightLabelOption](../../models/components/insightlabeloption.md)[] | :heavy_minus_sign:                                                               | Choice labels only, in display order.                                            |
| `levels`                                                                         | *string*[]                                                                       | :heavy_minus_sign:                                                               | Score labels only, ordered from the lowest level to the highest.                 |