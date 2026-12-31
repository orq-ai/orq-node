# PIICustomEntity1

## Example Usage

```typescript
import { PIICustomEntity1 } from "@orq-ai/node/models/components";

let value: PIICustomEntity1 = {
  name: "<value>",
  pattern: "<value>",
};
```

## Fields

| Field                                                                                                                       | Type                                                                                                                        | Required                                                                                                                    | Description                                                                                                                 |
| --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `contextKeywords`                                                                                                           | *string*[]                                                                                                                  | :heavy_minus_sign:                                                                                                          | Words that must appear near a match for it to count. Empty: the pattern matches on its own.                                 |
| `name`                                                                                                                      | *string*                                                                                                                    | :heavy_check_mark:                                                                                                          | Entity type reported for a match and used in placeholders (<NAME_1>). Upper snake case; must not be a built-in entity type. |
| `pattern`                                                                                                                   | *string*                                                                                                                    | :heavy_check_mark:                                                                                                          | Regular expression in Python regex syntax, matched case-insensitively.                                                      |
| `window`                                                                                                                    | *number*                                                                                                                    | :heavy_minus_sign:                                                                                                          | Words either side of a match searched for the context keywords. Defaults to 5.                                              |