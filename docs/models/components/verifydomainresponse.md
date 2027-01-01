# VerifyDomainResponse

## Example Usage

```typescript
import { VerifyDomainResponse } from "@orq-ai/node/models/components";

let value: VerifyDomainResponse = {
  domain: {
    id: "<id>",
    domain: "silver-minor.biz",
    status: "DOMAIN_VERIFICATION_STATUS_VERIFIED",
    txtName: "<value>",
    txtValue: "<value>",
    createdAt: new Date("2026-06-14T04:44:09.113Z"),
  },
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `domain`                                                                       | [components.DomainVerification](../../models/components/domainverification.md) | :heavy_check_mark:                                                             | N/A                                                                            |