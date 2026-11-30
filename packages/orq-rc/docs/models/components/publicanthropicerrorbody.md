# PublicAnthropicErrorBody

## Example Usage

```typescript
import { PublicAnthropicErrorBody } from "@orq-ai/node/models/components";

let value: PublicAnthropicErrorBody = {
  message: "<value>",
  type: "<value>",
};
```

## Fields

| Field                                                                                                                     | Type                                                                                                                      | Required                                                                                                                  | Description                                                                                                               |
| ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `message`                                                                                                                 | *string*                                                                                                                  | :heavy_check_mark:                                                                                                        | Human-readable message.                                                                                                   |
| `type`                                                                                                                    | *string*                                                                                                                  | :heavy_check_mark:                                                                                                        | Error category, for example invalid_request_error, authentication_error, not_found_error, rate_limit_error, or api_error. |