# ListMcpServerConnectionsResponse

## Example Usage

```typescript
import { ListMcpServerConnectionsResponse } from "@orq-ai/node/models/components";

let value: ListMcpServerConnectionsResponse = {};
```

## Fields

| Field                                                                              | Type                                                                               | Required                                                                           | Description                                                                        |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `object`                                                                           | *string*                                                                           | :heavy_minus_sign:                                                                 | Always "list".                                                                     |
| `data`                                                                             | [components.McpServerConnection](../../models/components/mcpserverconnection.md)[] | :heavy_minus_sign:                                                                 | Connections on the current page.                                                   |
| `hasMore`                                                                          | *boolean*                                                                          | :heavy_minus_sign:                                                                 | Whether further items exist beyond this page.                                      |