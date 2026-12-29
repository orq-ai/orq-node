# McpHeaderSecretInput

## Example Usage

```typescript
import { McpHeaderSecretInput } from "@orq-ai/node/models/components";

let value: McpHeaderSecretInput = {};
```

## Fields

| Field                                               | Type                                                | Required                                            | Description                                         |
| --------------------------------------------------- | --------------------------------------------------- | --------------------------------------------------- | --------------------------------------------------- |
| `key`                                               | *string*                                            | :heavy_minus_sign:                                  | Header name sent to the upstream server.            |
| `value`                                             | *string*                                            | :heavy_minus_sign:                                  | Header value; accepted on write and never returned. |