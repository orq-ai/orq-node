# ServerTool

A tool Anthropic runs, such as a web search. Identified by its versioned type.

## Example Usage

```typescript
import { ServerTool } from "@orq-ai/node/models/operations";

let value: ServerTool = {
  type: "<value>",
};
```

## Fields

| Field                                                        | Type                                                         | Required                                                     | Description                                                  |
| ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| `type`                                                       | *string*                                                     | :heavy_check_mark:                                           | Versioned server tool type, for example web_search_20250305. |
| `additionalProperties`                                       | Record<string, *any*>                                        | :heavy_minus_sign:                                           | N/A                                                          |