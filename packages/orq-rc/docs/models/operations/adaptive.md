# Adaptive

## Example Usage

```typescript
import { Adaptive } from "@orq-ai/node/models/operations";

let value: Adaptive = {
  type: "adaptive",
};
```

## Fields

| Field                                                  | Type                                                   | Required                                               | Description                                            |
| ------------------------------------------------------ | ------------------------------------------------------ | ------------------------------------------------------ | ------------------------------------------------------ |
| `effort`                                               | [operations.Effort](../../models/operations/effort.md) | :heavy_minus_sign:                                     | Reasoning effort.                                      |
| `type`                                                 | *"adaptive"*                                           | :heavy_check_mark:                                     | Block type.                                            |