# TracesListFacetValuesRequest

## Example Usage

```typescript
import { TracesListFacetValuesRequest } from "@orq-ai/node/models/operations";

let value: TracesListFacetValuesRequest = {
  field: "<value>",
};
```

## Fields

| Field                                                                                         | Type                                                                                          | Required                                                                                      | Description                                                                                   |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `field`                                                                                       | *string*                                                                                      | :heavy_check_mark:                                                                            | Facet field name returned by [List trace facets](/reference/traces/list-trace-facets).        |
| `from`                                                                                        | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_minus_sign:                                                                            | N/A                                                                                           |
| `to`                                                                                          | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_minus_sign:                                                                            | N/A                                                                                           |
| `limit`                                                                                       | *number*                                                                                      | :heavy_minus_sign:                                                                            | Maximum facet values to return. Defaults to 100; the maximum is 1000.                         |
| `filterOperator`                                                                              | *string*                                                                                      | :heavy_minus_sign:                                                                            | Combine filters with `and` or `or`. Defaults to `and`.                                        |
| `allAccessibleProjects`                                                                       | *boolean*                                                                                     | :heavy_minus_sign:                                                                            | Spans every project the caller belongs to instead of the active one.                          |