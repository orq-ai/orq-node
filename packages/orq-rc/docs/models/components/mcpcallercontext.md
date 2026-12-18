# McpCallerContext

Caller context the gateway forwards to an upstream server.

## Example Usage

```typescript
import { McpCallerContext } from "@orq-ai/node/models/components";

let value: McpCallerContext = {};
```

## Fields

| Field                                                                                                                                                                            | Type                                                                                                                                                                             | Required                                                                                                                                                                         | Description                                                                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `signedToken`                                                                                                                                                                    | *boolean*                                                                                                                                                                        | :heavy_minus_sign:                                                                                                                                                               | Sends a JWT signed by orq.ai in the X-Orq-Context header, with the caller's workspace, kind, IDs, Teams and groups. The upstream verifies it with the workspace federation JWKS. |
| `headers`                                                                                                                                                                        | Record<string, *string*>                                                                                                                                                         | :heavy_minus_sign:                                                                                                                                                               | Headers whose values are templates over the caller, such as {{caller.claims.region}}. A header whose value renders empty is not sent.                                            |