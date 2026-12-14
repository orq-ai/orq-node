# ThreadGitLinks

## Example Usage

```typescript
import { ThreadGitLinks } from "@orq-ai/node/models/components";

let value: ThreadGitLinks = {
  commits: 302677,
  merges: 637743,
  pushes: 41873,
  pullRequests: 812969,
  tickets: 602500,
};
```

## Fields

| Field                                        | Type                                         | Required                                     | Description                                  |
| -------------------------------------------- | -------------------------------------------- | -------------------------------------------- | -------------------------------------------- |
| `commits`                                    | *number*                                     | :heavy_check_mark:                           | Distinct commits, merge commits included.    |
| `merges`                                     | *number*                                     | :heavy_check_mark:                           | Distinct merge commits.                      |
| `pushes`                                     | *number*                                     | :heavy_check_mark:                           | Distinct branches pushed.                    |
| `pullRequests`                               | *number*                                     | :heavy_check_mark:                           | Distinct pull requests opened or referenced. |
| `tickets`                                    | *number*                                     | :heavy_check_mark:                           | Distinct tickets referenced.                 |
| `pullRequestUrls`                            | *string*[]                                   | :heavy_minus_sign:                           | Up to five pull request URLs, newest first.  |