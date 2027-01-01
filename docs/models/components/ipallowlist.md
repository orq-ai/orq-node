# IPAllowlist

## Example Usage

```typescript
import { IPAllowlist } from "@orq-ai/node/models/components";

let value: IPAllowlist = {
  enabled: false,
  ranges: [
    {
      id: "<id>",
      cidr: "<value>",
      description:
        "golden anti weakly embody optimistically separately soulful",
      createdAt: new Date("2025-05-06T18:42:41.952Z"),
    },
  ],
};
```

## Fields

| Field                                                      | Type                                                       | Required                                                   | Description                                                |
| ---------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- |
| `enabled`                                                  | *boolean*                                                  | :heavy_check_mark:                                         | N/A                                                        |
| `ranges`                                                   | [components.IPRange](../../models/components/iprange.md)[] | :heavy_check_mark:                                         | N/A                                                        |