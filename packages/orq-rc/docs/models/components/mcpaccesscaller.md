# McpAccessCaller

## Example Usage

```typescript
import { McpAccessCaller } from "@orq-ai/node/models/components";

let value: McpAccessCaller = {
  kind: "MCP_ACCESS_CALLER_KIND_GATEWAY_USER",
  id: "<id>",
};
```

## Fields

| Field                                                                                                                            | Type                                                                                                                             | Required                                                                                                                         | Description                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `kind`                                                                                                                           | [components.McpAccessCallerKind](../../models/components/mcpaccesscallerkind.md)                                                 | :heavy_check_mark:                                                                                                               | N/A                                                                                                                              |
| `id`                                                                                                                             | *string*                                                                                                                         | :heavy_check_mark:                                                                                                               | Account ID of a member, ID of a Team, gateway user or agent, group ID from the identity provider, or external ID of an identity. |