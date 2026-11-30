# ContentToolUse

A tool call the model made.

## Example Usage

```typescript
import { ContentToolUse } from "@orq-ai/node/models/operations";

let value: ContentToolUse = {
  id: "<id>",
  input: {
    "key": "<value>",
  },
  name: "<value>",
  type: "tool_use",
};
```

## Fields

| Field                                                                                                                                          | Type                                                                                                                                           | Required                                                                                                                                       | Description                                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`                                                                                                                                           | *string*                                                                                                                                       | :heavy_check_mark:                                                                                                                             | Tool call ID to answer in the next turn.                                                                                                       |
| `input`                                                                                                                                        | Record<string, *any*>                                                                                                                          | :heavy_check_mark:                                                                                                                             | Arguments the model supplied.                                                                                                                  |
| `name`                                                                                                                                         | *string*                                                                                                                                       | :heavy_check_mark:                                                                                                                             | Tool name.                                                                                                                                     |
| `type`                                                                                                                                         | [operations.CreateAnthropicMessageContentAnthropicResponseType](../../models/operations/createanthropicmessagecontentanthropicresponsetype.md) | :heavy_check_mark:                                                                                                                             | Block type.                                                                                                                                    |