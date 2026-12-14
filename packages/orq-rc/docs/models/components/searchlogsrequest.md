# SearchLogsRequest

## Example Usage

```typescript
import { SearchLogsRequest } from "@orq-ai/node/models/components";

let value: SearchLogsRequest = {};
```

## Fields

| Field                                                                                         | Type                                                                                          | Required                                                                                      | Description                                                                                   |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `from`                                                                                        | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_minus_sign:                                                                            | N/A                                                                                           |
| `to`                                                                                          | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_minus_sign:                                                                            | N/A                                                                                           |
| `query`                                                                                       | *string*                                                                                      | :heavy_minus_sign:                                                                            | Case-insensitive text search in the log body. Maximum 512 characters.                         |
| `filterOperator`                                                                              | *string*                                                                                      | :heavy_minus_sign:                                                                            | Combine filters with `and` or `or`. Defaults to `and`.                                        |
| `filters`                                                                                     | [components.TraceFilter](../../models/components/tracefilter.md)[]                            | :heavy_minus_sign:                                                                            | N/A                                                                                           |
| `sort`                                                                                        | [components.TraceSort](../../models/components/tracesort.md)[]                                | :heavy_minus_sign:                                                                            | N/A                                                                                           |
| `limit`                                                                                       | *number*                                                                                      | :heavy_minus_sign:                                                                            | Maximum rows to return. Defaults to 100 and is capped at 1000.                                |
| `pageToken`                                                                                   | *string*                                                                                      | :heavy_minus_sign:                                                                            | Opaque cursor for pagination; empty or absent means the first page.                           |