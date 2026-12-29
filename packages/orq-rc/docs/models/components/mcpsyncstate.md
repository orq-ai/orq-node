# McpSyncState

## Example Usage

```typescript
import { McpSyncState } from "@orq-ai/node/models/components";

let value: McpSyncState = {};
```

## Fields

| Field                                                                   | Type                                                                    | Required                                                                | Description                                                             |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `status`                                                                | [components.SyncStatus](../../models/components/syncstatus.md)          | :heavy_minus_sign:                                                      | N/A                                                                     |
| `toolsTotal`                                                            | *number*                                                                | :heavy_minus_sign:                                                      | Active tools in the catalog after the last sync.                        |
| `toolsAdded`                                                            | *number*                                                                | :heavy_minus_sign:                                                      | Tools that the last sync added.                                         |
| `toolsRemoved`                                                          | *number*                                                                | :heavy_minus_sign:                                                      | Tools that the last sync no longer found on the server.                 |
| `lastSyncedAt`                                                          | *string*                                                                | :heavy_minus_sign:                                                      | ISO 8601 timestamp of the last sync attempt.                            |
| `errors`                                                                | *string*[]                                                              | :heavy_minus_sign:                                                      | Problems found in the last sync. A successful sync can report some too. |
| `skillsTotal`                                                           | *number*                                                                | :heavy_minus_sign:                                                      | Skills in the catalog after the last sync.                              |