# AnnotationDefinitionSelectOption

## Example Usage

```typescript
import { AnnotationDefinitionSelectOption } from "@orq-ai/node/models/components";

let value: AnnotationDefinitionSelectOption = {
  id: "<id>",
  value: "<value>",
  sentiment: "negative",
  description: "task save knight",
  icon: "thumb-up",
};
```

## Fields

| Field                                                        | Type                                                         | Required                                                     | Description                                                  |
| ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| `id`                                                         | *string*                                                     | :heavy_check_mark:                                           | Option identifier.                                           |
| `value`                                                      | *string*                                                     | :heavy_check_mark:                                           | N/A                                                          |
| `sentiment`                                                  | [components.Sentiment](../../models/components/sentiment.md) | :heavy_check_mark:                                           | One of `neutral`, `positive` or `negative`.                  |
| `description`                                                | *string*                                                     | :heavy_check_mark:                                           | N/A                                                          |
| `icon`                                                       | [components.Icon](../../models/components/icon.md)           | :heavy_check_mark:                                           | Icon derived from `sentiment`.                               |