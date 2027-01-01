# ListEnvironmentsResponse

## Example Usage

```typescript
import { ListEnvironmentsResponse } from "@orq-ai/node/models/components";

let value: ListEnvironmentsResponse = {
  object: "<value>",
  data: [
    {
      id: "<id>",
      slug: "<value>",
      displayName: "Itzel.Friesen",
      description:
        "which ew ew anaesthetise bashfully among times french rigidly",
      createdAt: new Date("2026-02-04T19:13:55.462Z"),
      createdById: "<id>",
      updatedAt: new Date("2027-08-07T20:54:52.092Z"),
      updatedById: "<id>",
    },
  ],
  hasMore: false,
};
```

## Fields

| Field                                                              | Type                                                               | Required                                                           | Description                                                        |
| ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `object`                                                           | *string*                                                           | :heavy_check_mark:                                                 | N/A                                                                |
| `data`                                                             | [components.Environment](../../models/components/environment.md)[] | :heavy_check_mark:                                                 | N/A                                                                |
| `hasMore`                                                          | *boolean*                                                          | :heavy_check_mark:                                                 | N/A                                                                |