# WriteSandboxFileRawRequest

## Example Usage

```typescript
import { WriteSandboxFileRawRequest } from "@orq-ai/node/models/operations";

// No examples available for this model
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `sandboxId`                                                            | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `path`                                                                 | *string*                                                               | :heavy_minus_sign:                                                     | Required for binary transfers. For JSON, set path in the request body. |
| `requestBody`                                                          | *ReadableStream<Uint8Array>*                                           | :heavy_check_mark:                                                     | N/A                                                                    |