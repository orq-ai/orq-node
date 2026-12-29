# McpResource

## Example Usage

```typescript
import { McpResource } from "@orq-ai/node/models/components";

let value: McpResource = {};
```

## Fields

| Field                                                                                  | Type                                                                                   | Required                                                                               | Description                                                                            |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `uri`                                                                                  | *string*                                                                               | :heavy_minus_sign:                                                                     | URI of the resource.                                                                   |
| `name`                                                                                 | *string*                                                                               | :heavy_minus_sign:                                                                     | Name of the resource.                                                                  |
| `title`                                                                                | *string*                                                                               | :heavy_minus_sign:                                                                     | Human-readable name of the resource.                                                   |
| `description`                                                                          | *string*                                                                               | :heavy_minus_sign:                                                                     | What the resource contains.                                                            |
| `mimeType`                                                                             | *string*                                                                               | :heavy_minus_sign:                                                                     | MIME type of the resource.                                                             |
| `size`                                                                                 | *string*                                                                               | :heavy_minus_sign:                                                                     | Size of the resource in bytes.                                                         |
| `annotations`                                                                          | [components.McpResourceAnnotations](../../models/components/mcpresourceannotations.md) | :heavy_minus_sign:                                                                     | Hints about who the resource is for and how important it is.                           |
| `icons`                                                                                | [components.McpIcon](../../models/components/mcpicon.md)[]                             | :heavy_minus_sign:                                                                     | Icons of the resource.                                                                 |
| `meta`                                                                                 | [components.McpResourceMeta](../../models/components/mcpresourcemeta.md)               | :heavy_minus_sign:                                                                     | Resource `_meta` advertised upstream.                                                  |
| `selectionId`                                                                          | *string*                                                                               | :heavy_minus_sign:                                                                     | Opaque ID that selects this resource in `resource_ids` of a gateway link.              |