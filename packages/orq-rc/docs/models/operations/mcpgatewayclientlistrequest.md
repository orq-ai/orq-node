# McpGatewayClientListRequest

## Example Usage

```typescript
import { McpGatewayClientListRequest } from "@orq-ai/node/models/operations";

let value: McpGatewayClientListRequest = {
  mcpGatewayId: "<id>",
};
```

## Fields

| Field                                                                                     | Type                                                                                      | Required                                                                                  | Description                                                                               |
| ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `mcpGatewayId`                                                                            | *string*                                                                                  | :heavy_check_mark:                                                                        | Unique identifier of the MCP gateway.                                                     |
| `limit`                                                                                   | *number*                                                                                  | :heavy_minus_sign:                                                                        | Page size between 1 and 200. Defaults to 25.                                              |
| `startingAfter`                                                                           | *string*                                                                                  | :heavy_minus_sign:                                                                        | Cursor for the page after the given client ID. Mutually exclusive with `ending_before`.   |
| `endingBefore`                                                                            | *string*                                                                                  | :heavy_minus_sign:                                                                        | Cursor for the page before the given client ID. Mutually exclusive with `starting_after`. |
| `search`                                                                                  | *string*                                                                                  | :heavy_minus_sign:                                                                        | Case-insensitive match against the client name and the email of the user who approved it. |