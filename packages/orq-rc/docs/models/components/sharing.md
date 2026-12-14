# Sharing

Sharing controls which projects in the workspace may use this entity and
 what they may do with it.

## Example Usage

```typescript
import { Sharing } from "@orq-ai/node/models/components";

let value: Sharing = {};
```

## Fields

| Field                                                                                                  | Type                                                                                                   | Required                                                                                               | Description                                                                                            |
| ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| `allProjects`                                                                                          | [components.SharingAllProjects](../../models/components/sharingallprojects.md)                         | :heavy_minus_sign:                                                                                     | Visible to every project in the workspace.                                                             |
| `selected`                                                                                             | [components.SharingSelectedProjects](../../models/components/sharingselectedprojects.md)               | :heavy_minus_sign:                                                                                     | Visible to the listed projects only.                                                                   |
| `allowVersionPin`                                                                                      | *boolean*                                                                                              | :heavy_minus_sign:                                                                                     | Allows projects to pin a version where supported. This setting has no effect on MCP gateways.          |
| `allowFork`                                                                                            | *boolean*                                                                                              | :heavy_minus_sign:                                                                                     | Allows projects to create a detached copy where supported. This setting has no effect on MCP gateways. |
| `autoGrantNewProjects`                                                                                 | *boolean*                                                                                              | :heavy_minus_sign:                                                                                     | New projects created after this sharing config is applied should<br/> receive access automatically.    |