# Upstream

Values before the gateway's `tool_overrides`; set only when the gateway overrides the tool.

## Example Usage

```typescript
import { Upstream } from "@orq-ai/node/models/components";

let value: Upstream = {};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `title`                                                                        | *string*                                                                       | :heavy_minus_sign:                                                             | Human-readable label, when the source sends one.                               |
| `description`                                                                  | *string*                                                                       | :heavy_minus_sign:                                                             | Tool description.                                                              |
| `annotations`                                                                  | [components.McpToolAnnotations](../../models/components/mcptoolannotations.md) | :heavy_minus_sign:                                                             | Behaviour hints.                                                               |