# ServerToolUse

A tool call Anthropic ran on the server.

## Example Usage

```typescript
import { ServerToolUse } from "@orq-ai/node/models/operations";

let value: ServerToolUse = {
  id: "<id>",
  input: {},
  name: "<value>",
  type: "server_tool_use",
};
```

## Fields

| Field                                                                                                                                                | Type                                                                                                                                                 | Required                                                                                                                                             | Description                                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`                                                                                                                                                 | *string*                                                                                                                                             | :heavy_check_mark:                                                                                                                                   | Server tool call ID.                                                                                                                                 |
| `input`                                                                                                                                              | Record<string, *any*>                                                                                                                                | :heavy_check_mark:                                                                                                                                   | Arguments for the server tool.                                                                                                                       |
| `name`                                                                                                                                               | *string*                                                                                                                                             | :heavy_check_mark:                                                                                                                                   | Server tool name.                                                                                                                                    |
| `type`                                                                                                                                               | [operations.CreateAnthropicMessageContentAnthropicResponse200Type](../../models/operations/createanthropicmessagecontentanthropicresponse200type.md) | :heavy_check_mark:                                                                                                                                   | Block type.                                                                                                                                          |