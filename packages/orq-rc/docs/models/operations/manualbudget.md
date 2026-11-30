# ManualBudget

## Example Usage

```typescript
import { ManualBudget } from "@orq-ai/node/models/operations";

let value: ManualBudget = {
  budgetTokens: 54574,
  type: "enabled",
};
```

## Fields

| Field                                                          | Type                                                           | Required                                                       | Description                                                    |
| -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- |
| `budgetTokens`                                                 | *number*                                                       | :heavy_check_mark:                                             | Tokens the model may spend thinking. Must be below max_tokens. |
| `type`                                                         | *"enabled"*                                                    | :heavy_check_mark:                                             | Block type.                                                    |