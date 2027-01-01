# FindLogPatternsResponse

## Example Usage

```typescript
import { FindLogPatternsResponse } from "@orq-ai/node/models/components";

let value: FindLogPatternsResponse = {
  object: "<value>",
  data: [],
  meta: {
    requestId: "<id>",
    from: new Date("2027-04-03T00:31:33.527Z"),
    to: new Date("2025-07-12T12:16:48.755Z"),
    totalCount: "<value>",
    sampledCount: "<value>",
    truncated: true,
    warnings: [
      "<value 1>",
    ],
  },
};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `object`                                                                         | *string*                                                                         | :heavy_check_mark:                                                               | Object discriminator; always "list".                                             |
| `data`                                                                           | [components.LogPattern](../../models/components/logpattern.md)[]                 | :heavy_check_mark:                                                               | N/A                                                                              |
| `meta`                                                                           | [components.FindLogPatternsMeta](../../models/components/findlogpatternsmeta.md) | :heavy_check_mark:                                                               | N/A                                                                              |