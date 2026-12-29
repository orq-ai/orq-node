# TestMcpGatewayPoliciesRequest

## Example Usage

```typescript
import { TestMcpGatewayPoliciesRequest } from "@orq-ai/node/models/components";

let value: TestMcpGatewayPoliciesRequest = {
  caller: {
    kind: "MCP_ACCESS_CALLER_KIND_AGENT",
    id: "<id>",
  },
};
```

## Fields

| Field                                                                                                                                                                 | Type                                                                                                                                                                  | Required                                                                                                                                                              | Description                                                                                                                                                           |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `caller`                                                                                                                                                              | [components.McpAccessCaller](../../models/components/mcpaccesscaller.md)                                                                                              | :heavy_check_mark:                                                                                                                                                    | Caller to test; API keys cannot be tested. The test does not check that an IdP group, agent or identity exists.                                                       |
| `item`                                                                                                                                                                | [components.McpGatewayPolicyTestItem](../../models/components/mcpgatewaypolicytestitem.md)                                                                            | :heavy_minus_sign:                                                                                                                                                    | Tool, prompt, resource or skill to test, even if the gateway does not expose it. Omit it to test every exposed tool, prompt and resource, and the skills in `skills`. |
| `skills`                                                                                                                                                              | [components.McpAccessSkillRef](../../models/components/mcpaccessskillref.md)[]                                                                                        | :heavy_minus_sign:                                                                                                                                                    | Skills to test when `item` is omitted. A skill that is not listed here is not tested.                                                                                 |