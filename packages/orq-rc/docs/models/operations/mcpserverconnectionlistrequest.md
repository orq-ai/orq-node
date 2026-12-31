# McpServerConnectionListRequest

## Example Usage

```typescript
import { McpServerConnectionListRequest } from "@orq-ai/node/models/operations";

let value: McpServerConnectionListRequest = {
  mcpServerId: "<id>",
};
```

## Fields

| Field                                              | Type                                               | Required                                           | Description                                        |
| -------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------- |
| `mcpServerId`                                      | *string*                                           | :heavy_check_mark:                                 | Unique identifier of the MCP server.               |
| `limit`                                            | *number*                                           | :heavy_minus_sign:                                 | Page size between 1 and 200. Defaults to 25.       |
| `startingAfter`                                    | *string*                                           | :heavy_minus_sign:                                 | Cursor for the page after the given connection ID. |