# ListAnthropicModelsResponseBody

Models listed.

## Example Usage

```typescript
import { ListAnthropicModelsResponseBody } from "@orq-ai/node/models/operations";

let value: ListAnthropicModelsResponseBody = {
  data: [],
  firstId: null,
  hasMore: true,
  lastId: "<id>",
};
```

## Fields

| Field                                                                                | Type                                                                                 | Required                                                                             | Description                                                                          |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `data`                                                                               | [components.PublicAnthropicModel](../../models/components/publicanthropicmodel.md)[] | :heavy_check_mark:                                                                   | Models in this page.                                                                 |
| `firstId`                                                                            | *string*                                                                             | :heavy_check_mark:                                                                   | ID of the first model in the page.                                                   |
| `hasMore`                                                                            | *boolean*                                                                            | :heavy_check_mark:                                                                   | Whether more models follow this page.                                                |
| `lastId`                                                                             | *string*                                                                             | :heavy_check_mark:                                                                   | ID of the last model in the page.                                                    |