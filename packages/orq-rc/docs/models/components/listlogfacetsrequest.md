# ListLogFacetsRequest

## Example Usage

```typescript
import { ListLogFacetsRequest } from "@orq-ai/node/models/components";

let value: ListLogFacetsRequest = {};
```

## Fields

| Field                                                                                         | Type                                                                                          | Required                                                                                      | Description                                                                                   |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `from`                                                                                        | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_minus_sign:                                                                            | N/A                                                                                           |
| `to`                                                                                          | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_minus_sign:                                                                            | N/A                                                                                           |
| `keyLimit`                                                                                    | *number*                                                                                      | :heavy_minus_sign:                                                                            | Maximum keys per attribute family. Defaults to 50. Accepts 1 to 1000.                         |
| `valueLimit`                                                                                  | *number*                                                                                      | :heavy_minus_sign:                                                                            | Maximum top values per key. Defaults to 10. Accepts 1 to 20.                                  |
| `query`                                                                                       | *string*                                                                                      | :heavy_minus_sign:                                                                            | Case-insensitive text search in the log body. Maximum 512 characters.                         |
| `filterOperator`                                                                              | *string*                                                                                      | :heavy_minus_sign:                                                                            | Combine filters with `and` or `or`. Defaults to `and`.                                        |
| `filters`                                                                                     | [components.TraceFilter](../../models/components/tracefilter.md)[]                            | :heavy_minus_sign:                                                                            | N/A                                                                                           |