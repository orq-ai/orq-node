# McpHealthCheckResult

## Example Usage

```typescript
import { McpHealthCheckResult } from "@orq-ai/node/models/components";

let value: McpHealthCheckResult = {};
```

## Fields

| Field                                  | Type                                   | Required                               | Description                            |
| -------------------------------------- | -------------------------------------- | -------------------------------------- | -------------------------------------- |
| `checkedAt`                            | *string*                               | :heavy_minus_sign:                     | Time of the check, in RFC 3339 format. |
| `ok`                                   | *boolean*                              | :heavy_minus_sign:                     | Whether the check passed.              |
| `latencyMs`                            | *number*                               | :heavy_minus_sign:                     | Duration of the check in milliseconds. |