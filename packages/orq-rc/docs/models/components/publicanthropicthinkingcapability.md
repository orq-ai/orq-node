# PublicAnthropicThinkingCapability

## Example Usage

```typescript
import { PublicAnthropicThinkingCapability } from "@orq-ai/node/models/components";

let value: PublicAnthropicThinkingCapability = {
  supported: false,
  types: {
    adaptive: {
      supported: false,
    },
    enabled: {
      supported: false,
    },
  },
};
```

## Fields

| Field                                                                                              | Type                                                                                               | Required                                                                                           | Description                                                                                        |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `supported`                                                                                        | *boolean*                                                                                          | :heavy_check_mark:                                                                                 | Whether the model can think before answering.                                                      |
| `types`                                                                                            | [components.PublicAnthropicThinkingTypes](../../models/components/publicanthropicthinkingtypes.md) | :heavy_check_mark:                                                                                 | N/A                                                                                                |