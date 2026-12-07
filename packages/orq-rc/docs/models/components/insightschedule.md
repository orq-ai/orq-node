# InsightSchedule

## Example Usage

```typescript
import { InsightSchedule } from "@orq-ai/node/models/components";

let value: InsightSchedule = {};
```

## Fields

| Field                                                                                                                                     | Type                                                                                                                                      | Required                                                                                                                                  | Description                                                                                                                               |
| ----------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `cron`                                                                                                                                    | *string*                                                                                                                                  | :heavy_minus_sign:                                                                                                                        | Empty disables scheduled analysis. Non-empty values are validated by the<br/> service as cron expressions with a minimum cadence of one hour. |