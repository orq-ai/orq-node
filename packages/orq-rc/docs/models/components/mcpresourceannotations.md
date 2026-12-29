# McpResourceAnnotations

Upstream annotations shared by resource and resource template descriptors.

## Example Usage

```typescript
import { McpResourceAnnotations } from "@orq-ai/node/models/components";

let value: McpResourceAnnotations = {};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `audience`                                                                       | *string*[]                                                                       | :heavy_minus_sign:                                                               | Who the resource is for: `user`, `assistant` or both.                            |
| `lastModified`                                                                   | *string*                                                                         | :heavy_minus_sign:                                                               | Time of the last change to the resource, in ISO 8601 format.                     |
| `priority`                                                                       | *number*                                                                         | :heavy_minus_sign:                                                               | Importance of the resource, from 0 to 1. Omitted when the server sent none or 0. |