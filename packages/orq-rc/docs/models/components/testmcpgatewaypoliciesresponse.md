# TestMcpGatewayPoliciesResponse

## Example Usage

```typescript
import { TestMcpGatewayPoliciesResponse } from "@orq-ai/node/models/components";

let value: TestMcpGatewayPoliciesResponse = {};
```

## Fields

| Field                                                                                                                  | Type                                                                                                                   | Required                                                                                                               | Description                                                                                                            |
| ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `results`                                                                                                              | [components.McpGatewayPolicyTestResult](../../models/components/mcpgatewaypolicytestresult.md)[]                       | :heavy_minus_sign:                                                                                                     | Result of `item`, or of every item that a policy matches or may match. When `revoked` is true, it includes every item. |
| `allowedCount`                                                                                                         | *number*                                                                                                               | :heavy_minus_sign:                                                                                                     | Number of items whose decision is ALLOWED, including the ones left out of `results`. It is 0 when `item` is sent.      |
| `revoked`                                                                                                              | *boolean*                                                                                                              | :heavy_minus_sign:                                                                                                     | True when the caller is a gateway user that is no longer active, which blocks every item.                              |