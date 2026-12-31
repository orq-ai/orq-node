# CustomEntity

A tenant-defined entity type: a regex, optionally gated on context keywords.

## Example Usage

```typescript
import { CustomEntity } from "@orq-ai/node/models/components";

let value: CustomEntity = {};
```

## Fields

| Field                                                                                                                          | Type                                                                                                                           | Required                                                                                                                       | Description                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `name`                                                                                                                         | *string*                                                                                                                       | :heavy_minus_sign:                                                                                                             | Entity type reported for a match and used in placeholders (`<NAME_1>`).<br/> Upper snake case; must not be a built-in entity type. |
| `pattern`                                                                                                                      | *string*                                                                                                                       | :heavy_minus_sign:                                                                                                             | Regular expression in Python `regex` syntax, matched case-insensitively.                                                       |
| `contextKeywords`                                                                                                              | *string*[]                                                                                                                     | :heavy_minus_sign:                                                                                                             | Words that must appear near a match for it to count. Empty: the pattern<br/> matches on its own.                               |
| `window`                                                                                                                       | *number*                                                                                                                       | :heavy_minus_sign:                                                                                                             | Words either side of a match searched for the context keywords. Defaults<br/> to 5.                                            |