# UpdateBudgetResponse

## Example Usage

```typescript
import { UpdateBudgetResponse } from "@orq-ai/node/models/components";

let value: UpdateBudgetResponse = {
  budget: {
    budgetId: "<id>",
    limits: {},
    createdAt: new Date("2027-08-26T14:49:06.351Z"),
    updatedAt: new Date("2026-02-23T19:12:16.202Z"),
  },
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `budget`                                                                       | [components.BudgetRestResponse](../../models/components/budgetrestresponse.md) | :heavy_check_mark:                                                             | Updated budget.                                                                |