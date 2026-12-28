# RoutingRuleModel

## Example Usage

```typescript
import { RoutingRuleModel } from "@orq-ai/node/models/components";

let value: RoutingRuleModel = {};
```

## Fields

| Field                                                        | Type                                                         | Required                                                     | Description                                                  |
| ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| `model`                                                      | *string*                                                     | :heavy_minus_sign:                                           | Model to route to, in `provider/model` format.               |
| `displayName`                                                | *string*                                                     | :heavy_minus_sign:                                           | Optional display name for the model entry.                   |
| `weight`                                                     | *number*                                                     | :heavy_minus_sign:                                           | Optional weight for weighted routing. Defaults to 0.5.       |
| `integrationId`                                              | *string*                                                     | :heavy_minus_sign:                                           | Optional provider integration ID to route the model through. |