# GetBudgetResponse

## Example Usage

```typescript
import { GetBudgetResponse } from "@orq-ai/node/models/components";

let value: GetBudgetResponse = {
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
| `budget`                                                                       | [components.BudgetRestResponse](../../models/components/budgetrestresponse.md) | :heavy_check_mark:                                                             | Requested budget.                                                              |