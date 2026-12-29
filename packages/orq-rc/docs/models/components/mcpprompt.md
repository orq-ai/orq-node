# McpPrompt

## Example Usage

```typescript
import { McpPrompt } from "@orq-ai/node/models/components";

let value: McpPrompt = {};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `name`                                                                         | *string*                                                                       | :heavy_minus_sign:                                                             | Name of the prompt on its server.                                              |
| `title`                                                                        | *string*                                                                       | :heavy_minus_sign:                                                             | Human-readable name of the prompt.                                             |
| `description`                                                                  | *string*                                                                       | :heavy_minus_sign:                                                             | What the prompt does.                                                          |
| `arguments`                                                                    | [components.McpPromptArgument](../../models/components/mcppromptargument.md)[] | :heavy_minus_sign:                                                             | Arguments that the prompt accepts.                                             |
| `icons`                                                                        | [components.McpIcon](../../models/components/mcpicon.md)[]                     | :heavy_minus_sign:                                                             | Icons of the prompt.                                                           |
| `meta`                                                                         | [components.McpPromptMeta](../../models/components/mcppromptmeta.md)           | :heavy_minus_sign:                                                             | Prompt `_meta` sent by the server.                                             |
| `selectionId`                                                                  | *string*                                                                       | :heavy_minus_sign:                                                             | ID that selects this prompt in `prompt_ids` of a gateway link.                 |