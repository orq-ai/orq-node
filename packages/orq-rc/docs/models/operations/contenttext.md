# ContentText

Text the model produced.

## Example Usage

```typescript
import { ContentText } from "@orq-ai/node/models/operations";

let value: ContentText = {
  text: "<value>",
  type: "text",
};
```

## Fields

| Field                                                            | Type                                                             | Required                                                         | Description                                                      |
| ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- |
| `citations`                                                      | Record<string, *any*>                                            | :heavy_minus_sign:                                               | Source citations, when the model cited documents.                |
| `text`                                                           | *string*                                                         | :heavy_check_mark:                                               | Generated text.                                                  |
| `type`                                                           | [operations.ContentType](../../models/operations/contenttype.md) | :heavy_check_mark:                                               | Block type.                                                      |