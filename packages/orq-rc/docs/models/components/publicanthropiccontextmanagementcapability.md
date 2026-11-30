# PublicAnthropicContextManagementCapability

## Example Usage

```typescript
import { PublicAnthropicContextManagementCapability } from "@orq-ai/node/models/components";

let value: PublicAnthropicContextManagementCapability = {
  clearThinking20251015: {
    supported: true,
  },
  clearToolUses20250919: {
    supported: false,
  },
  compact20260112: {
    supported: false,
  },
  supported: false,
};
```

## Fields

| Field                                                                                        | Type                                                                                         | Required                                                                                     | Description                                                                                  |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `clearThinking20251015`                                                                      | [components.PublicAnthropicCapability](../../models/components/publicanthropiccapability.md) | :heavy_check_mark:                                                                           | N/A                                                                                          |
| `clearToolUses20250919`                                                                      | [components.PublicAnthropicCapability](../../models/components/publicanthropiccapability.md) | :heavy_check_mark:                                                                           | N/A                                                                                          |
| `compact20260112`                                                                            | [components.PublicAnthropicCapability](../../models/components/publicanthropiccapability.md) | :heavy_check_mark:                                                                           | N/A                                                                                          |
| `supported`                                                                                  | *boolean*                                                                                    | :heavy_check_mark:                                                                           | Whether the model supports context management.                                               |