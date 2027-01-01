# GetModelCatalogModelResponse

## Example Usage

```typescript
import { GetModelCatalogModelResponse } from "@orq-ai/node/models/components";

let value: GetModelCatalogModelResponse = {
  model: {
    id: "<id>",
    created: new Date("2027-08-06T14:41:40.843Z"),
    name: "<value>",
    description:
      "brave conjecture garage preheat dramatic braid popularity brr",
    provider: {
      id: "<id>",
      logo: "<value>",
    },
    endpoints: [],
    modalities: {
      input: [],
      output: [
        "<value 1>",
      ],
    },
    offeringOf: "<value>",
    supportedParameters: [
      "<value 1>",
    ],
    supportedTiers: [
      "<value 1>",
    ],
    location: [
      "<value 1>",
      "<value 2>",
    ],
    features: [],
    deprecated: false,
    zdr: false,
  },
};
```

## Fields

| Field                                                | Type                                                 | Required                                             | Description                                          |
| ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- |
| `model`                                              | [components.Model](../../models/components/model.md) | :heavy_check_mark:                                   | Requested catalog entry.                             |