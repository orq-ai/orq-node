# AnnotationDefinitionSelectOptionInput

## Example Usage

```typescript
import { AnnotationDefinitionSelectOptionInput } from "@orq-ai/node/models/components";

let value: AnnotationDefinitionSelectOptionInput = {
  id: "<id>",
  value: "<value>",
  description: "apropos mammoth fortunate frantically",
};
```

## Fields

| Field                                                                                                                                  | Type                                                                                                                                   | Required                                                                                                                               | Description                                                                                                                            |
| -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `id`                                                                                                                                   | *string*                                                                                                                               | :heavy_check_mark:                                                                                                                     | A ULID you generate for the option.                                                                                                    |
| `value`                                                                                                                                | *string*                                                                                                                               | :heavy_check_mark:                                                                                                                     | N/A                                                                                                                                    |
| `sentiment`                                                                                                                            | [components.AnnotationDefinitionSelectOptionInputSentiment](../../models/components/annotationdefinitionselectoptioninputsentiment.md) | :heavy_minus_sign:                                                                                                                     | One of `neutral`, `positive` or `negative`. Defaults to `neutral` when omitted.                                                        |
| `description`                                                                                                                          | *string*                                                                                                                               | :heavy_check_mark:                                                                                                                     | N/A                                                                                                                                    |