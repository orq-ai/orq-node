# CreateMcpGatewayPolicyResponse

## Example Usage

```typescript
import { CreateMcpGatewayPolicyResponse } from "@orq-ai/node/models/components";

let value: CreateMcpGatewayPolicyResponse = {};
```

## Fields

| Field                                                                                                                                                                   | Type                                                                                                                                                                    | Required                                                                                                                                                                | Description                                                                                                                                                             |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `policy`                                                                                                                                                                | [components.McpGatewayPolicy](../../models/components/mcpgatewaypolicy.md)                                                                                              | :heavy_minus_sign:                                                                                                                                                      | McpGatewayPolicy blocks or monitors what callers use inside an MCP gateway. Everything a caller reaches through the gateway stays usable unless a BLOCK policy matches. |