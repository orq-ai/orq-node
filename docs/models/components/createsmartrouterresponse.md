# CreateSmartRouterResponse

## Example Usage

```typescript
import { CreateSmartRouterResponse } from "@orq-ai/node/models/components";

let value: CreateSmartRouterResponse = {
  smartRouter: {
    smartRouterId: "<id>",
    key: "<key>",
    modelRef: "<value>",
    models: [
      "<value 1>",
    ],
    profile: "SMART_ROUTER_PROFILE_BALANCED",
    enabled: false,
    createdAt: new Date("2025-10-25T07:13:10.665Z"),
    updatedAt: new Date("2027-12-05T02:31:31.024Z"),
  },
};
```

## Fields

| Field                                                            | Type                                                             | Required                                                         | Description                                                      |
| ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- |
| `smartRouter`                                                    | [components.SmartRouter](../../models/components/smartrouter.md) | :heavy_check_mark:                                               | N/A                                                              |