# WebSearchToolResult

Results of a server-side web search.

## Example Usage

```typescript
import { WebSearchToolResult } from "@orq-ai/node/models/operations";

let value: WebSearchToolResult = {
  toolUseId: "<id>",
  type: "web_search_tool_result",
};
```

## Fields

| Field                                                                                                                                                                              | Type                                                                                                                                                                               | Required                                                                                                                                                                           | Description                                                                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `content`                                                                                                                                                                          | Record<string, *any*>                                                                                                                                                              | :heavy_minus_sign:                                                                                                                                                                 | Search results, or an error object when the search failed.                                                                                                                         |
| `toolUseId`                                                                                                                                                                        | *string*                                                                                                                                                                           | :heavy_check_mark:                                                                                                                                                                 | ID of the server tool call this result answers.                                                                                                                                    |
| `type`                                                                                                                                                                             | [operations.CreateAnthropicMessageContentAnthropicResponse200ApplicationJSONType](../../models/operations/createanthropicmessagecontentanthropicresponse200applicationjsontype.md) | :heavy_check_mark:                                                                                                                                                                 | Block type.                                                                                                                                                                        |