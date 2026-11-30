# WebhookUpdateRequestBody

Fields to update: `url`, `content_type`, `display_name`, `secret`, `enabled`, and `events`. Omitted fields are unchanged. `events` replaces the stored subscription list. Unknown fields are ignored.

## Example Usage

```typescript
import { WebhookUpdateRequestBody } from "@orq-ai/node/models/operations";

let value: WebhookUpdateRequestBody = {};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `url`              | *string*           | :heavy_minus_sign: | N/A                |
| `contentType`      | *string*           | :heavy_minus_sign: | N/A                |
| `displayName`      | *string*           | :heavy_minus_sign: | N/A                |
| `secret`           | *string*           | :heavy_minus_sign: | N/A                |
| `enabled`          | *boolean*          | :heavy_minus_sign: | N/A                |
| `events`           | *string*[]         | :heavy_minus_sign: | N/A                |