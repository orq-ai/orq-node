# InsightUpdateRequest

## Example Usage

```typescript
import { InsightUpdateRequest } from "@orq-ai/node/models/operations";

let value: InsightUpdateRequest = {
  insightId: "<id>",
  insightConfig: {},
};
```

## Fields

| Field                                                                | Type                                                                 | Required                                                             | Description                                                          |
| -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `insightId`                                                          | *string*                                                             | :heavy_check_mark:                                                   | N/A                                                                  |
| `updateMask`                                                         | *string*                                                             | :heavy_minus_sign:                                                   | N/A                                                                  |
| `insightConfig`                                                      | [components.InsightConfig](../../models/components/insightconfig.md) | :heavy_check_mark:                                                   | N/A                                                                  |