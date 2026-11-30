# TwoProviderBlock

Any other block type, passed through to the provider.

## Example Usage

```typescript
import { TwoProviderBlock } from "@orq-ai/node/models/operations";

let value: TwoProviderBlock = {
  type: "<value>",
};
```

## Fields

| Field                  | Type                   | Required               | Description            |
| ---------------------- | ---------------------- | ---------------------- | ---------------------- |
| `type`                 | *string*               | :heavy_check_mark:     | Block type.            |
| `additionalProperties` | Record<string, *any*>  | :heavy_minus_sign:     | N/A                    |