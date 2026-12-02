# AgentToolInputRunAuth

How the request authenticates. The token is sent as the `Authorization: Bearer` header, so `headers` must not set `Authorization`.

## Example Usage

```typescript
import { AgentToolInputRunAuth } from "@orq-ai/node/models/operations";

let value: AgentToolInputRunAuth = {
  type: "workload_federation",
  outboundConnectionId: "<id>",
};
```

## Fields

| Field                                                                                                                        | Type                                                                                                                         | Required                                                                                                                     | Description                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `type`                                                                                                                       | [operations.StreamRunAgentAgentToolInputRunAgentsType](../../models/operations/streamrunagentagenttoolinputrunagentstype.md) | :heavy_check_mark:                                                                                                           | Authenticate with a token from an outbound workload federation connection.                                                   |
| `outboundConnectionId`                                                                                                       | *string*                                                                                                                     | :heavy_check_mark:                                                                                                           | The ID of the outbound federation connection that issues the bearer token.                                                   |