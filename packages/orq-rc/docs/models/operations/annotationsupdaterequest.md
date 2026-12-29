# AnnotationsUpdateRequest

## Example Usage

```typescript
import { AnnotationsUpdateRequest } from "@orq-ai/node/models/operations";

let value: AnnotationsUpdateRequest = {
  id: "<id>",
  updateAnnotationDefinitionRequest: {
    type: "text",
    displayName: "Ryann.Jacobson",
    description: "deck statue about minority where crowded coal hmph yesterday",
  },
};
```

## Fields

| Field                                                                                                        | Type                                                                                                         | Required                                                                                                     | Description                                                                                                  |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| `id`                                                                                                         | *string*                                                                                                     | :heavy_check_mark:                                                                                           | N/A                                                                                                          |
| `updateAnnotationDefinitionRequest`                                                                          | [components.UpdateAnnotationDefinitionRequest](../../models/components/updateannotationdefinitionrequest.md) | :heavy_check_mark:                                                                                           | N/A                                                                                                          |