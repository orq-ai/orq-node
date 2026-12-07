# InsightListRequest

## Example Usage

```typescript
import { InsightListRequest } from "@orq-ai/node/models/operations";

let value: InsightListRequest = {};
```

## Fields

| Field                                                                                                                            | Type                                                                                                                             | Required                                                                                                                         | Description                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `limit`                                                                                                                          | *number*                                                                                                                         | :heavy_minus_sign:                                                                                                               | N/A                                                                                                                              |
| `startingAfter`                                                                                                                  | *string*                                                                                                                         | :heavy_minus_sign:                                                                                                               | Cursor for forward pagination. Set to the id of the last item from the<br/> previous page. Cannot be combined with ending_before. |
| `endingBefore`                                                                                                                   | *string*                                                                                                                         | :heavy_minus_sign:                                                                                                               | Cursor for backward pagination. Set to the id of the first item from the<br/> previous page. Cannot be combined with starting_after. |
| `query`                                                                                                                          | *string*                                                                                                                         | :heavy_minus_sign:                                                                                                               | N/A                                                                                                                              |