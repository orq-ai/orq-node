# DeleteAnnotationDefinitionResponse

`deletedCount` is 0 when no annotation definition matched the id.

## Example Usage

```typescript
import { DeleteAnnotationDefinitionResponse } from "@orq-ai/node/models/components";

let value: DeleteAnnotationDefinitionResponse = {
  acknowledged: true,
  deletedCount: 516893,
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `acknowledged`     | *boolean*          | :heavy_check_mark: | N/A                |
| `deletedCount`     | *number*           | :heavy_check_mark: | N/A                |