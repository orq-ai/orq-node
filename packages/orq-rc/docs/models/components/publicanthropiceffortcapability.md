# PublicAnthropicEffortCapability

## Example Usage

```typescript
import { PublicAnthropicEffortCapability } from "@orq-ai/node/models/components";

let value: PublicAnthropicEffortCapability = {
  high: {
    supported: true,
  },
  low: {
    supported: false,
  },
  max: {
    supported: true,
  },
  medium: {
    supported: true,
  },
  supported: false,
  xhigh: {
    supported: true,
  },
};
```

## Fields

| Field                                                                                        | Type                                                                                         | Required                                                                                     | Description                                                                                  |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `high`                                                                                       | [components.PublicAnthropicCapability](../../models/components/publicanthropiccapability.md) | :heavy_check_mark:                                                                           | N/A                                                                                          |
| `low`                                                                                        | [components.PublicAnthropicCapability](../../models/components/publicanthropiccapability.md) | :heavy_check_mark:                                                                           | N/A                                                                                          |
| `max`                                                                                        | [components.PublicAnthropicCapability](../../models/components/publicanthropiccapability.md) | :heavy_check_mark:                                                                           | N/A                                                                                          |
| `medium`                                                                                     | [components.PublicAnthropicCapability](../../models/components/publicanthropiccapability.md) | :heavy_check_mark:                                                                           | N/A                                                                                          |
| `supported`                                                                                  | *boolean*                                                                                    | :heavy_check_mark:                                                                           | Whether the model supports effort control.                                                   |
| `xhigh`                                                                                      | [components.PublicAnthropicCapability](../../models/components/publicanthropiccapability.md) | :heavy_check_mark:                                                                           | N/A                                                                                          |