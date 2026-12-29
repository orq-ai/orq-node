# Health

Result of the health checks.

## Example Usage

```typescript
import { Health } from "@orq-ai/node/models/components";

let value: Health = {};
```

## Fields

| Field                                                                                | Type                                                                                 | Required                                                                             | Description                                                                          |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `status`                                                                             | [components.McpHealthStatus](../../models/components/mcphealthstatus.md)             | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `coverage`                                                                           | [components.McpHealthCoverage](../../models/components/mcphealthcoverage.md)         | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `lastCheckedAt`                                                                      | *string*                                                                             | :heavy_minus_sign:                                                                   | Time of the last check, in RFC 3339 format.                                          |
| `lastHealthyAt`                                                                      | *string*                                                                             | :heavy_minus_sign:                                                                   | Time of the last check that passed, in RFC 3339 format.                              |
| `latencyMs`                                                                          | *number*                                                                             | :heavy_minus_sign:                                                                   | Duration of the last check in milliseconds.                                          |
| `consecutiveFailures`                                                                | *number*                                                                             | :heavy_minus_sign:                                                                   | Failed checks in a row.                                                              |
| `errorMessage`                                                                       | *string*                                                                             | :heavy_minus_sign:                                                                   | Why the last check failed.                                                           |
| `recentChecks`                                                                       | [components.McpHealthCheckResult](../../models/components/mcphealthcheckresult.md)[] | :heavy_minus_sign:                                                                   | Last 48 checks, oldest first.                                                        |