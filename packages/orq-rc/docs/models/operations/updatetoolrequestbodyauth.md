# UpdateToolRequestBodyAuth

How the request authenticates. The token is sent as the `Authorization: Bearer` header, so `headers` must not set `Authorization`.

## Example Usage

```typescript
import { UpdateToolRequestBodyAuth } from "@orq-ai/node/models/operations";

let value: UpdateToolRequestBodyAuth = {
  type: "workload_federation",
  outboundConnectionId: "<id>",
};
```

## Fields

| Field                                                                                                                          | Type                                                                                                                           | Required                                                                                                                       | Description                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `type`                                                                                                                         | [operations.UpdateToolRequestBodyToolsRequest3HttpType](../../models/operations/updatetoolrequestbodytoolsrequest3httptype.md) | :heavy_check_mark:                                                                                                             | Authenticate with a token from an outbound workload federation connection.                                                     |
| `outboundConnectionId`                                                                                                         | *string*                                                                                                                       | :heavy_check_mark:                                                                                                             | The ID of the outbound federation connection that issues the bearer token.                                                     |