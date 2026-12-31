# PiiCustomEntity

## Example Usage

```typescript
import { PiiCustomEntity } from "@orq-ai/node/models/components";

let value: PiiCustomEntity = {};
```

## Fields

| Field                                                                                                                         | Type                                                                                                                          | Required                                                                                                                      | Description                                                                                                                   |
| ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `name`                                                                                                                        | *string*                                                                                                                      | :heavy_minus_sign:                                                                                                            | Entity type reported for a match and used in placeholders (`<NAME_1>`). Upper snake case; must not be a built-in entity type. |
| `pattern`                                                                                                                     | *string*                                                                                                                      | :heavy_minus_sign:                                                                                                            | Regular expression in Python `regex` syntax, matched case-insensitively. Checked by the PII detector when saved.              |
| `contextKeywords`                                                                                                             | *string*[]                                                                                                                    | :heavy_minus_sign:                                                                                                            | Words that must appear near a match for it to count. Empty: the pattern matches on its own.                                   |
| `window`                                                                                                                      | *number*                                                                                                                      | :heavy_minus_sign:                                                                                                            | Words either side of a match searched for the context keywords. Defaults to 5.                                                |