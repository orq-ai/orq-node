# ListSmartRoutersResponse

## Example Usage

```typescript
import { ListSmartRoutersResponse } from "@orq-ai/node/models/components";

let value: ListSmartRoutersResponse = {
  object: "<value>",
  data: [
    {
      smartRouterId: "<id>",
      key: "<key>",
      modelRef: "<value>",
      models: [
        "<value 1>",
      ],
      profile: "SMART_ROUTER_PROFILE_COST",
      enabled: false,
      createdAt: new Date("2025-04-05T19:47:48.462Z"),
      updatedAt: new Date("2026-05-04T23:50:36.591Z"),
    },
  ],
  hasMore: true,
};
```

## Fields

| Field                                                                           | Type                                                                            | Required                                                                        | Description                                                                     |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `object`                                                                        | *string*                                                                        | :heavy_check_mark:                                                              | Object type for this collection. Always `list`.                                 |
| `data`                                                                          | [components.SmartRouter](../../models/components/smartrouter.md)[]              | :heavy_check_mark:                                                              | Smart Routers in the current page.                                              |
| `hasMore`                                                                       | *boolean*                                                                       | :heavy_check_mark:                                                              | Whether more Smart Routers are available in the requested pagination direction. |