# ResourceCatalog

Resources and resource templates found in the last sync, omitted when listing servers. When they depend on the caller's credentials or variables, only the sync response includes them.

## Example Usage

```typescript
import { ResourceCatalog } from "@orq-ai/node/models/components";

let value: ResourceCatalog = {};
```

## Fields

| Field                                                                              | Type                                                                               | Required                                                                           | Description                                                                        |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `resources`                                                                        | [components.McpResource](../../models/components/mcpresource.md)[]                 | :heavy_minus_sign:                                                                 | Resources that the server offers.                                                  |
| `resourceTemplates`                                                                | [components.McpResourceTemplate](../../models/components/mcpresourcetemplate.md)[] | :heavy_minus_sign:                                                                 | Resource templates that the server offers.                                         |
| `resourcesStatus`                                                                  | [components.McpDiscoveryStatus](../../models/components/mcpdiscoverystatus.md)     | :heavy_minus_sign:                                                                 | N/A                                                                                |
| `resourceTemplatesStatus`                                                          | [components.McpDiscoveryStatus](../../models/components/mcpdiscoverystatus.md)     | :heavy_minus_sign:                                                                 | N/A                                                                                |