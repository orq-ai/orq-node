# DeleteResponseResponseBody

Response deleted successfully.

## Example Usage

```typescript
import { DeleteResponseResponseBody } from "@orq-ai/node/models/operations";

let value: DeleteResponseResponseBody = {
  deleted: true,
  id: "<id>",
  object: "response.deleted",
};
```

## Fields

| Field                                                                              | Type                                                                               | Required                                                                           | Description                                                                        |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `deleted`                                                                          | *boolean*                                                                          | :heavy_check_mark:                                                                 | Always true when the response was deleted.                                         |
| `id`                                                                               | *string*                                                                           | :heavy_check_mark:                                                                 | The ID of the deleted response.                                                    |
| `object`                                                                           | [operations.DeleteResponseObject](../../models/operations/deleteresponseobject.md) | :heavy_check_mark:                                                                 | Always "response.deleted".                                                         |