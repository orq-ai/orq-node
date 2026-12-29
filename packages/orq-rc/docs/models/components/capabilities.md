# Capabilities

Capabilities the server advertised in the last sync. When they depend on the caller's credentials or variables, only the sync response includes them.

## Example Usage

```typescript
import { Capabilities } from "@orq-ai/node/models/components";

let value: Capabilities = {};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `tools`                                                                        | *boolean*                                                                      | :heavy_minus_sign:                                                             | Whether the server offers tools.                                               |
| `resources`                                                                    | *boolean*                                                                      | :heavy_minus_sign:                                                             | Whether the server offers resources.                                           |
| `prompts`                                                                      | *boolean*                                                                      | :heavy_minus_sign:                                                             | Whether the server offers prompts.                                             |
| `completions`                                                                  | *boolean*                                                                      | :heavy_minus_sign:                                                             | Whether the server suggests values for prompt and resource template arguments. |