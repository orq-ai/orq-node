# Notifier

Notifier resource. The destination field present on the resource depends on `type` and is captured in `oneOf`.


## Supported Types

### `components.EmailNotifier`

```typescript
const value: components.EmailNotifier = {
  type: "NOTIFIER_TYPE_SLACK_WEBHOOK",
  emails: [
    "<value 1>",
    "<value 2>",
  ],
  id: "<id>",
  displayName: "Rhiannon.Huels",
  createdAt: new Date("2025-10-31T18:37:41.373Z"),
  updatedAt: new Date("2027-05-22T14:34:07.503Z"),
};
```

### `components.SlackWebhookNotifier`

```typescript
const value: components.SlackWebhookNotifier = {
  type: "NOTIFIER_TYPE_SLACK_WEBHOOK",
  incomingWebhookUrl: "https://fussy-precedent.net/",
  id: "<id>",
  displayName: "Ludie.VonRueden6",
  createdAt: new Date("2026-03-10T00:01:54.215Z"),
  updatedAt: new Date("2025-06-01T12:04:00.044Z"),
};
```

### `components.GenericWebhookNotifier`

```typescript
const value: components.GenericWebhookNotifier = {
  type: "NOTIFIER_TYPE_SLACK_WEBHOOK",
  webhookUrl: "https://stable-heartache.org",
  id: "<id>",
  displayName: "Maxine_Ritchie",
  createdAt: new Date("2027-06-28T07:44:43.330Z"),
  updatedAt: new Date("2026-08-30T10:34:17.765Z"),
};
```

