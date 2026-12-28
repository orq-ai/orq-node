# ~~CreateImageVariationPrompt~~

Deprecated. Existing Prompts and the Prompt API continue to work. Use [Agents](https://docs.orq.ai/ai-studio/ai-engineering/build-agents.md) for new work.

> :warning: **DEPRECATED**: This will be removed in a future release, please migrate away from it as soon as possible.

## Example Usage

```typescript
import { CreateImageVariationPrompt } from "@orq-ai/node/models/operations";

let value: CreateImageVariationPrompt = {
  id: "prompt_01ARZ3NDEKTSV4RRFFQ69G5FAV",
  version: "latest",
};
```

## Fields

| Field                                                                                            | Type                                                                                             | Required                                                                                         | Description                                                                                      | Example                                                                                          |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `id`                                                                                             | *string*                                                                                         | :heavy_check_mark:                                                                               | Unique identifier of the prompt to use                                                           | prompt_01ARZ3NDEKTSV4RRFFQ69G5FAV                                                                |
| `version`                                                                                        | [operations.CreateImageVariationVersion](../../models/operations/createimagevariationversion.md) | :heavy_check_mark:                                                                               | Version of the prompt to use (currently only "latest" supported)                                 | latest                                                                                           |