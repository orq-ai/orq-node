# FactoryBudgetScope

Caps requests from the factory's work units. Available to workspaces with access to the Factories preview. The Node.js SDK includes this scope starting with the 4.20 prerelease.

## Example Usage

```typescript
import { FactoryBudgetScope } from "@orq-ai/node/models/components";

let value: FactoryBudgetScope = {
  factoryId: "<id>",
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `factoryId`        | *string*           | :heavy_check_mark: | N/A                |