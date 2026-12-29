# PromptCatalog

Prompts found in the last sync, omitted when listing servers. When they depend on the caller's credentials or variables, only the sync response includes them.

## Example Usage

```typescript
import { PromptCatalog } from "@orq-ai/node/models/components";

let value: PromptCatalog = {};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `prompts`                                                                      | [components.McpPrompt](../../models/components/mcpprompt.md)[]                 | :heavy_minus_sign:                                                             | Prompts that the server offers.                                                |
| `status`                                                                       | [components.McpDiscoveryStatus](../../models/components/mcpdiscoverystatus.md) | :heavy_minus_sign:                                                             | N/A                                                                            |