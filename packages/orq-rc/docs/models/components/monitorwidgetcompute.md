# MonitorWidgetCompute

## Example Usage

```typescript
import { MonitorWidgetCompute } from "@orq-ai/node/models/components";

let value: MonitorWidgetCompute = {
  metric: "<value>",
};
```

## Fields

| Field                                                                                                                                                | Type                                                                                                                                                 | Required                                                                                                                                             | Description                                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `metric`                                                                                                                                             | *string*                                                                                                                                             | :heavy_check_mark:                                                                                                                                   | Source-owned metric identifier.                                                                                                                      |
| `operation`                                                                                                                                          | *string*                                                                                                                                             | :heavy_minus_sign:                                                                                                                                   | Source-owned aggregation operation advertised by telemetry capabilities.<br/> May be omitted for `genai.*` metrics, which default to their canonical op. |