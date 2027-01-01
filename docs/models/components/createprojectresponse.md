# CreateProjectResponse

## Example Usage

```typescript
import { CreateProjectResponse } from "@orq-ai/node/models/components";

let value: CreateProjectResponse = {
  project: {
    projectId: "<id>",
    name: "<value>",
    key: "<key>",
    isArchived: true,
    isDefault: false,
    teams: [
      "<value 1>",
    ],
    createdAt: new Date("2027-04-16T15:58:10.373Z"),
    updatedAt: new Date("2026-12-05T23:25:08.909Z"),
  },
};
```

## Fields

| Field                                                    | Type                                                     | Required                                                 | Description                                              |
| -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- |
| `project`                                                | [components.Project](../../models/components/project.md) | :heavy_check_mark:                                       | Newly created project.                                   |