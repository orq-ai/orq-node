# RestoreSkillVersionResponse

## Example Usage

```typescript
import { RestoreSkillVersionResponse } from "@orq-ai/node/models/components";

let value: RestoreSkillVersionResponse = {
  skill: {
    skillId: "<id>",
    displayName: "Frederik.Bartell",
    description: "cycle deeply arbitrate wavy er cinder",
    tags: [
      "<value 1>",
    ],
    projectId: "<id>",
    path: "/opt/share",
    createdAt: new Date("2027-01-27T17:07:29.078Z"),
    updatedAt: new Date("2025-10-20T03:52:41.009Z"),
    createdById: "<id>",
    updatedById: "<id>",
    instructions: "<value>",
    version: "<value>",
  },
};
```

## Fields

| Field                                                | Type                                                 | Required                                             | Description                                          |
| ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- |
| `skill`                                              | [components.Skill](../../models/components/skill.md) | :heavy_check_mark:                                   | Restored skill.                                      |