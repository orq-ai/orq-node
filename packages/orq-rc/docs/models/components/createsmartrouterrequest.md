# CreateSmartRouterRequest

## Example Usage

```typescript
import { CreateSmartRouterRequest } from "@orq-ai/node/models/components";

let value: CreateSmartRouterRequest = {
  key: "<key>",
  models: [],
  profile: "SMART_ROUTER_PROFILE_BALANCED",
};
```

## Fields

| Field                                                                                                                              | Type                                                                                                                               | Required                                                                                                                           | Description                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `key`                                                                                                                              | *string*                                                                                                                           | :heavy_check_mark:                                                                                                                 | Unique key for the Smart Router within the workspace. Use lowercase letters, numbers, and hyphens.                                 |
| `models`                                                                                                                           | *string*[]                                                                                                                         | :heavy_check_mark:                                                                                                                 | Pool of 2 to 50 distinct eligible models. Each value uses `provider/model` format.                                                 |
| `profile`                                                                                                                          | [components.SmartRouterProfile](../../models/components/smartrouterprofile.md)                                                     | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |
| `sessionAffinity`                                                                                                                  | [components.SmartRouterSessionAffinity](../../models/components/smartroutersessionaffinity.md)                                     | :heavy_minus_sign:                                                                                                                 | N/A                                                                                                                                |
| `defaultModel`                                                                                                                     | *string*                                                                                                                           | :heavy_minus_sign:                                                                                                                 | Pool model that serves the request when the routing decision is unavailable. Must be one of `models`. Omit to use the first model. |