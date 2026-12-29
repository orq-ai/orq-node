# McpAuthConfig

## Example Usage

```typescript
import { McpAuthConfig } from "@orq-ai/node/models/components";

let value: McpAuthConfig = {
  type: "MCP_AUTH_TYPE_WORKLOAD_FEDERATION",
};
```

## Fields

| Field                                                                                                                                | Type                                                                                                                                 | Required                                                                                                                             | Description                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `type`                                                                                                                               | [components.McpAuthType](../../models/components/mcpauthtype.md)                                                                     | :heavy_check_mark:                                                                                                                   | N/A                                                                                                                                  |
| `staticHeaders`                                                                                                                      | [components.McpHeaderSecret](../../models/components/mcpheadersecret.md)[]                                                           | :heavy_minus_sign:                                                                                                                   | Headers sent upstream on every request; at least one entry when type is STATIC_HEADERS.                                              |
| `oauth`                                                                                                                              | [components.McpOAuthConfig](../../models/components/mcpoauthconfig.md)                                                               | :heavy_minus_sign:                                                                                                                   | OAuth client for the upstream authorization server; set when type is OAUTH_CLIENT_CREDENTIALS, PER_USER_OAUTH or ENTERPRISE_MANAGED. |
| `outboundConnectionId`                                                                                                               | *string*                                                                                                                             | :heavy_minus_sign:                                                                                                                   | Outbound workload federation connection that supplies the bearer token; set when type is WORKLOAD_FEDERATION.                        |