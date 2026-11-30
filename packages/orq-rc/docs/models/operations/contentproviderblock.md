# ContentProviderBlock

Any other block type the provider returned, passed through unchanged.

## Example Usage

```typescript
import { ContentProviderBlock } from "@orq-ai/node/models/operations";

let value: ContentProviderBlock = {
  type: "<value>",
};
```

## Fields

| Field                  | Type                   | Required               | Description            |
| ---------------------- | ---------------------- | ---------------------- | ---------------------- |
| `type`                 | *string*               | :heavy_check_mark:     | Block type.            |
| `additionalProperties` | Record<string, *any*>  | :heavy_minus_sign:     | N/A                    |