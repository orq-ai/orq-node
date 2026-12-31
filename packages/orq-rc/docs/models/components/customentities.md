# CustomEntities

## Example Usage

```typescript
import { CustomEntities } from "@orq-ai/node/models/components";

let value: CustomEntities = {
  name: "<value>",
  pattern: "<value>",
};
```

## Fields

| Field                                                                                                                       | Type                                                                                                                        | Required                                                                                                                    | Description                                                                                                                 |
| --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `name`                                                                                                                      | *string*                                                                                                                    | :heavy_check_mark:                                                                                                          | Entity type reported for a match and used in placeholders (<NAME_1>). Upper snake case; must not be a built-in entity type. |
| `pattern`                                                                                                                   | *string*                                                                                                                    | :heavy_check_mark:                                                                                                          | Regular expression in Python `regex` syntax, matched case-insensitively.                                                    |
| `contextKeywords`                                                                                                           | *string*[]                                                                                                                  | :heavy_minus_sign:                                                                                                          | Words that must appear near a match for it to count. Empty: the pattern matches on its own.                                 |
| `window`                                                                                                                    | *number*                                                                                                                    | :heavy_minus_sign:                                                                                                          | Words either side of a match searched for the context keywords. Defaults to 5.                                              |