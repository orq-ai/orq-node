# ListSandboxesRequest

## Example Usage

```typescript
import { ListSandboxesRequest } from "@orq-ai/node/models/operations";

let value: ListSandboxesRequest = {
  projectId: "<id>",
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `projectId`        | *string*           | :heavy_check_mark: | N/A                |
| `limit`            | *number*           | :heavy_minus_sign: | N/A                |
| `startingAfter`    | *string*           | :heavy_minus_sign: | N/A                |
| `state`            | *string*           | :heavy_minus_sign: | N/A                |
| `idPrefix`         | *string*           | :heavy_minus_sign: | N/A                |
| `includeSummary`   | *boolean*          | :heavy_minus_sign: | N/A                |