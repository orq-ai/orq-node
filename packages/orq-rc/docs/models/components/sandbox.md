# Sandbox

## Example Usage

```typescript
import { Sandbox } from "@orq-ai/node/models/components";

let value: Sandbox = {
  id: "<id>",
  projectId: "<id>",
  state: "created",
  revision: "<value>",
  idleTimeoutSeconds: 434802,
  createdAt: new Date("2026-02-21T01:08:01.221Z"),
  expiresAt: new Date("2025-08-27T15:24:19.946Z"),
  imageId: "<id>",
};
```

## Fields

| Field                                                                                                | Type                                                                                                 | Required                                                                                             | Description                                                                                          |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `id`                                                                                                 | *string*                                                                                             | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `projectId`                                                                                          | *string*                                                                                             | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `state`                                                                                              | [components.State](../../models/components/state.md)                                                 | :heavy_check_mark:                                                                                   | A failed sandbox cannot resume. You can read its command history and usage until deletion or expiry. |
| `revision`                                                                                           | *string*                                                                                             | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `idleTimeoutSeconds`                                                                                 | *number*                                                                                             | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `createdAt`                                                                                          | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)        | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `expiresAt`                                                                                          | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)        | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `checkpointGeneration`                                                                               | *number*                                                                                             | :heavy_minus_sign:                                                                                   | N/A                                                                                                  |
| `imageId`                                                                                            | *string*                                                                                             | :heavy_check_mark:                                                                                   | Project image chosen at creation. Create a new sandbox to change the image.                          |