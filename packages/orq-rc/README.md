# @orq-ai/node

Developer-friendly & type-safe Typescript SDK specifically catered to leverage *@orq-ai/node* API.

<div align="left">
    <a href="https://www.speakeasy.com/?utm_source=@orq-ai/node&utm_campaign=typescript"><img src="https://custom-icon-badges.demolab.com/badge/-Built%20By%20Speakeasy-212015?style=for-the-badge&logoColor=FBE331&logo=speakeasy&labelColor=545454" /></a>
    <a href="https://opensource.org/licenses/MIT">
        <img src="https://img.shields.io/badge/License-MIT-blue.svg" style="width: 100px; height: 28px;" />
    </a>
</div>

<!-- Start Summary [summary] -->
## Summary

orq.ai API: orq.ai API documentation

For more information about the API: [orq.ai Documentation](https://docs.orq.ai)
<!-- End Summary [summary] -->

<!-- Start Table of Contents [toc] -->
## Table of Contents
<!-- $toc-max-depth=2 -->
* [@orq-ai/node](#orq-ainode)
  * [SDK Installation](#sdk-installation)
  * [Requirements](#requirements)
  * [SDK Example Usage](#sdk-example-usage)
  * [Authentication](#authentication)
  * [Available Resources and Operations](#available-resources-and-operations)
  * [Standalone functions](#standalone-functions)
  * [Server-sent event streaming](#server-sent-event-streaming)
  * [File uploads](#file-uploads)
  * [Retries](#retries)
  * [Error Handling](#error-handling)
  * [Server Selection](#server-selection)
  * [Custom HTTP Client](#custom-http-client)
  * [Debugging](#debugging)
* [Development](#development)
  * [Maturity](#maturity)
  * [Contributions](#contributions)

<!-- End Table of Contents [toc] -->

<!-- Start SDK Installation [installation] -->
## SDK Installation

The SDK can be installed with either [npm](https://www.npmjs.com/), [pnpm](https://pnpm.io/), [bun](https://bun.sh/) or [yarn](https://classic.yarnpkg.com/en/) package managers.

### NPM

```bash
npm add @orq-ai/node
```

### PNPM

```bash
pnpm add @orq-ai/node
```

### Bun

```bash
bun add @orq-ai/node
```

### Yarn

```bash
yarn add @orq-ai/node
```
<!-- End SDK Installation [installation] -->

<!-- Start Requirements [requirements] -->
## Requirements

For supported JavaScript runtimes, please consult [RUNTIMES.md](RUNTIMES.md).

### Lazy operation loading in Node.js

The `/node` entry point and its lazy SDK classes are generated for every SDK. No `gen.yaml` flag is needed; Node.js applications opt in to loading operation functions on first use by changing their import:

```typescript
import { Orq } from "@orq-ai/node/node";

const sdk = new Orq();
```

The `/node` entry point keeps the same method signatures, pagination behaviour, and response helpers. Operation modules load through dynamic imports when a method is called. Models and error classes are shared with the standard entry points, rather than bundled into separate copies.

The standard package entry point and SDK subpaths retain their static imports. Keep using those entry points in browser bundles, including IIFE and UMD builds, to avoid dynamic-import chunks. Custom root exports may still load additional modules.

The Node SDK classes live in `src/sdk/*.lazy.ts`. Custom code regions in the standard SDK classes are not copied to these classes; apply any required customisations to their separate regions. Accept-header enums have the same values, but their enum objects are specific to each entry point.

Generated model schemas are constructed synchronously and cached on first use with either entry point. Importing a model does not construct its schema; parsing or inspecting a schema does. This does not require changing the configured Zod version.

`Object.freeze`, `Object.seal`, and `Object.preventExtensions` construct the schema and apply to the cached Zod object. Zod's own restrictions on frozen schemas still apply, including methods that install properties on first access.
<!-- End Requirements [requirements] -->

<!-- Start SDK Example Usage [usage] -->
## SDK Example Usage

### Example

```typescript
import { Orq } from "@orq-ai/node";

const orq = new Orq({
  apiKey: process.env["ORQ_API_KEY"] ?? "",
});

async function run() {
  const result = await orq.deployments.invoke({
    key: "<key>",
    identity: {
      id: "contact_01ARZ3NDEKTSV4RRFFQ69G5FAV",
      displayName: "Jane Doe",
      email: "jane.doe@example.com",
      metadata: [
        {
          "department": "Engineering",
          "role": "Senior Developer",
        },
      ],
      logoUrl: "https://example.com/avatars/jane-doe.jpg",
      tags: [
        "hr",
        "engineering",
      ],
    },
    documents: [
      {
        text:
          "The refund policy allows customers to return items within 30 days of purchase for a full refund.",
        metadata: {
          fileName: "refund_policy.pdf",
          fileType: "application/pdf",
          pageNumber: 1,
        },
      },
      {
        text: "Premium members receive free shipping on all orders over $50.",
        metadata: {
          fileName: "membership_benefits.md",
          fileType: "text/markdown",
        },
      },
    ],
  });

  console.log(result);
}

run();

```
<!-- End SDK Example Usage [usage] -->

<!-- Start Authentication [security] -->
## Authentication

### Per-Client Security Schemes

This SDK supports the following security scheme globally:

| Name     | Type | Scheme      | Environment Variable |
| -------- | ---- | ----------- | -------------------- |
| `apiKey` | http | HTTP Bearer | `ORQ_API_KEY`        |

To authenticate with the API the `apiKey` parameter must be set when initializing the SDK client instance. For example:
```typescript
import { Orq } from "@orq-ai/node";

const orq = new Orq({
  apiKey: process.env["ORQ_API_KEY"] ?? "",
});

async function run() {
  const result = await orq.deployments.invoke({
    key: "<key>",
    identity: {
      id: "contact_01ARZ3NDEKTSV4RRFFQ69G5FAV",
      displayName: "Jane Doe",
      email: "jane.doe@example.com",
      metadata: [
        {
          "department": "Engineering",
          "role": "Senior Developer",
        },
      ],
      logoUrl: "https://example.com/avatars/jane-doe.jpg",
      tags: [
        "hr",
        "engineering",
      ],
    },
    documents: [
      {
        text:
          "The refund policy allows customers to return items within 30 days of purchase for a full refund.",
        metadata: {
          fileName: "refund_policy.pdf",
          fileType: "application/pdf",
          pageNumber: 1,
        },
      },
      {
        text: "Premium members receive free shipping on all orders over $50.",
        metadata: {
          fileName: "membership_benefits.md",
          fileType: "text/markdown",
        },
      },
    ],
  });

  console.log(result);
}

run();

```
<!-- End Authentication [security] -->

<!-- Start Available Resources and Operations [operations] -->
## Available Resources and Operations

<details open>
<summary>Available methods</summary>

### [AgentDeployments](docs/sdks/agentdeployments/README.md)

* [list](docs/sdks/agentdeployments/README.md#list) - ListAgentDeployments
* [create](docs/sdks/agentdeployments/README.md#create) - CreateAgentDeployment
* [retrieve](docs/sdks/agentdeployments/README.md#retrieve) - GetAgentDeployment
* [delete](docs/sdks/agentdeployments/README.md#delete) - DeleteAgentDeployment
* [update](docs/sdks/agentdeployments/README.md#update) - UpdateAgentDeployment
* [listRuns](docs/sdks/agentdeployments/README.md#listruns) - ListAgentDeploymentRuns
* [retrieveRun](docs/sdks/agentdeployments/README.md#retrieverun) - GetAgentDeploymentRun
* [run](docs/sdks/agentdeployments/README.md#run) - RunAgentDeployment

### [Agents](docs/sdks/agents/README.md)

* [create](docs/sdks/agents/README.md#create) - Create agent
* [list](docs/sdks/agents/README.md#list) - List agents
* [delete](docs/sdks/agents/README.md#delete) - Delete agent
* [retrieve](docs/sdks/agents/README.md#retrieve) - Retrieve agent
* [update](docs/sdks/agents/README.md#update) - Update agent
* [~~invoke~~](docs/sdks/agents/README.md#invoke) - Execute an agent task :warning: **Deprecated**
* [~~run~~](docs/sdks/agents/README.md#run) - Run an agent with configuration :warning: **Deprecated**
* [~~streamRun~~](docs/sdks/agents/README.md#streamrun) - Run agent with streaming response :warning: **Deprecated**
* [~~stream~~](docs/sdks/agents/README.md#stream) - Stream agent execution in real-time :warning: **Deprecated**

#### [Agents.External](docs/sdks/external/README.md)

* [list](docs/sdks/external/README.md#list) - List external agents
* [create](docs/sdks/external/README.md#create) - Create external agent
* [retrieve](docs/sdks/external/README.md#retrieve) - Retrieve external agent
* [delete](docs/sdks/external/README.md#delete) - Delete external agent
* [update](docs/sdks/external/README.md#update) - Update external agent
* [refreshCard](docs/sdks/external/README.md#refreshcard) - Refresh external agent card
* [testConnection](docs/sdks/external/README.md#testconnection) - Test external agent connection

#### [~~Agents.Responses~~](docs/sdks/orqresponses/README.md)

* [~~create~~](docs/sdks/orqresponses/README.md#create) - Create response :warning: **Deprecated**
* [~~get~~](docs/sdks/orqresponses/README.md#get) - Get response :warning: **Deprecated**

### [Alerts](docs/sdks/alerts/README.md)

* [list](docs/sdks/alerts/README.md#list) - List alerts
* [create](docs/sdks/alerts/README.md#create) - Create an alert
* [get](docs/sdks/alerts/README.md#get) - Retrieve an alert
* [delete](docs/sdks/alerts/README.md#delete) - Delete an alert
* [update](docs/sdks/alerts/README.md#update) - Update an alert
* [listTriggers](docs/sdks/alerts/README.md#listtriggers) - List alert triggers
* [listTriggerEvents](docs/sdks/alerts/README.md#listtriggerevents) - List alert trigger events

### [AnnotationDefinitions](docs/sdks/annotationdefinitions/README.md)

* [list](docs/sdks/annotationdefinitions/README.md#list) - List annotation definitions
* [create](docs/sdks/annotationdefinitions/README.md#create) - Create an annotation definition
* [get](docs/sdks/annotationdefinitions/README.md#get) - Retrieve an annotation definition
* [delete](docs/sdks/annotationdefinitions/README.md#delete) - Delete an annotation definition
* [update](docs/sdks/annotationdefinitions/README.md#update) - Update an annotation definition

### [AnnotationQueues](docs/sdks/annotationqueues/README.md)

* [list](docs/sdks/annotationqueues/README.md#list) - List annotation queues
* [create](docs/sdks/annotationqueues/README.md#create) - Create an annotation queue
* [retrieve](docs/sdks/annotationqueues/README.md#retrieve) - Retrieve an annotation queue
* [delete](docs/sdks/annotationqueues/README.md#delete) - Delete an annotation queue
* [update](docs/sdks/annotationqueues/README.md#update) - Update an annotation queue
* [clear](docs/sdks/annotationqueues/README.md#clear) - Clear an annotation queue
* [listItems](docs/sdks/annotationqueues/README.md#listitems) - Query items from an annotation queue
* [addItems](docs/sdks/annotationqueues/README.md#additems) - Add items to an annotation queue
* [removeItems](docs/sdks/annotationqueues/README.md#removeitems) - Remove items from an annotation queue
* [retrieveItem](docs/sdks/annotationqueues/README.md#retrieveitem) - Retrieve an annotation queue item

### [Annotations](docs/sdks/annotations/README.md)

* [create](docs/sdks/annotations/README.md#create) - Annotate a span
* [delete](docs/sdks/annotations/README.md#delete) - Remove an annotation from a span

### [Anthropic](docs/sdks/anthropic/README.md)

* [create](docs/sdks/anthropic/README.md#create) - Create a message
* [countTokens](docs/sdks/anthropic/README.md#counttokens) - Count message tokens
* [list](docs/sdks/anthropic/README.md#list) - List models
* [retrieve](docs/sdks/anthropic/README.md#retrieve) - Retrieve a model

### [ApiKeys](docs/sdks/apikeys/README.md)

* [list](docs/sdks/apikeys/README.md#list) - List API keys
* [create](docs/sdks/apikeys/README.md#create) - Create a new API key
* [listCapabilities](docs/sdks/apikeys/README.md#listcapabilities) - List capability catalog
* [delete](docs/sdks/apikeys/README.md#delete) - Delete an API key
* [get](docs/sdks/apikeys/README.md#get) - Retrieve an API key
* [update](docs/sdks/apikeys/README.md#update) - Update an API key

### [AuditLogDestinations](docs/sdks/auditlogdestinations/README.md)

* [list](docs/sdks/auditlogdestinations/README.md#list) - List audit log destinations
* [create](docs/sdks/auditlogdestinations/README.md#create) - Create an audit log destination
* [get](docs/sdks/auditlogdestinations/README.md#get) - Retrieve an audit log destination
* [delete](docs/sdks/auditlogdestinations/README.md#delete) - Delete an audit log destination
* [update](docs/sdks/auditlogdestinations/README.md#update) - Update an audit log destination
* [listDeliveries](docs/sdks/auditlogdestinations/README.md#listdeliveries) - List deliveries
* [replay](docs/sdks/auditlogdestinations/README.md#replay) - Replay audit events
* [rotateSecret](docs/sdks/auditlogdestinations/README.md#rotatesecret) - Rotate the signing secret
* [test](docs/sdks/auditlogdestinations/README.md#test) - Send a test event

### [Batches](docs/sdks/batches/README.md)

* [list](docs/sdks/batches/README.md#list) - List batches
* [create](docs/sdks/batches/README.md#create) - Create batch
* [retrieve](docs/sdks/batches/README.md#retrieve) - Retrieve batch
* [cancel](docs/sdks/batches/README.md#cancel) - Cancel batch
* [downloadResults](docs/sdks/batches/README.md#downloadresults) - Download batch results

### [Budgets](docs/sdks/budgets/README.md)

* [list](docs/sdks/budgets/README.md#list) - List budgets
* [create](docs/sdks/budgets/README.md#create) - Create a new budget
* [get](docs/sdks/budgets/README.md#get) - Retrieve a budget
* [delete](docs/sdks/budgets/README.md#delete) - Delete a budget
* [update](docs/sdks/budgets/README.md#update) - Update a budget
* [resetConsumption](docs/sdks/budgets/README.md#resetconsumption) - Reset budget consumption

### [Chunking](docs/sdks/chunking/README.md)

* [parse](docs/sdks/chunking/README.md#parse) - Parse text

### [Datasets](docs/sdks/datasets/README.md)

* [list](docs/sdks/datasets/README.md#list) - List datasets
* [create](docs/sdks/datasets/README.md#create) - Create a dataset
* [retrieve](docs/sdks/datasets/README.md#retrieve) - Retrieve a dataset
* [delete](docs/sdks/datasets/README.md#delete) - Delete a dataset
* [update](docs/sdks/datasets/README.md#update) - Update a dataset
* [clear](docs/sdks/datasets/README.md#clear) - Delete all datapoints
* [listDatapoints](docs/sdks/datasets/README.md#listdatapoints) - List datapoints
* [createDatapoint](docs/sdks/datasets/README.md#createdatapoint) - Create datapoints
* [deleteDatapoints](docs/sdks/datasets/README.md#deletedatapoints) - Delete specific datapoints
* [createDatapoints](docs/sdks/datasets/README.md#createdatapoints) - Create multiple datapoints
* [retrieveDatapoint](docs/sdks/datasets/README.md#retrievedatapoint) - Retrieve a datapoint
* [deleteDatapoint](docs/sdks/datasets/README.md#deletedatapoint) - Delete a datapoint
* [updateDatapoint](docs/sdks/datasets/README.md#updatedatapoint) - Update a datapoint

### [Deployments](docs/sdks/deployments/README.md)

* [invoke](docs/sdks/deployments/README.md#invoke) - Invoke
* [stream](docs/sdks/deployments/README.md#stream) - Stream
* [list](docs/sdks/deployments/README.md#list) - List all deployments
* [listVersions](docs/sdks/deployments/README.md#listversions) - List deployment versions
* [getConfig](docs/sdks/deployments/README.md#getconfig) - Get config

### [Evals](docs/sdks/evals/README.md)

* [all](docs/sdks/evals/README.md#all) - Get all Evaluators
* [create](docs/sdks/evals/README.md#create) - Create an Evaluator
* [get](docs/sdks/evals/README.md#get) - Retrieve an Evaluator
* [delete](docs/sdks/evals/README.md#delete) - Delete an Evaluator
* [update](docs/sdks/evals/README.md#update) - Update an Evaluator
* [listVersions](docs/sdks/evals/README.md#listversions) - List evaluator versions
* [getVersion](docs/sdks/evals/README.md#getversion) - Get evaluator version
* [invoke](docs/sdks/evals/README.md#invoke) - Invoke a Custom Evaluator

### [Experiments](docs/sdks/experiments/README.md)

* [list](docs/sdks/experiments/README.md#list) - List experiments
* [create](docs/sdks/experiments/README.md#create) - Create an experiment
* [get](docs/sdks/experiments/README.md#get) - Get an experiment
* [delete](docs/sdks/experiments/README.md#delete) - Delete an experiment
* [update](docs/sdks/experiments/README.md#update) - Update an experiment
* [listRuns](docs/sdks/experiments/README.md#listruns) - List runs
* [createRun](docs/sdks/experiments/README.md#createrun) - Create a run
* [getRun](docs/sdks/experiments/README.md#getrun) - Get a run
* [deleteRun](docs/sdks/experiments/README.md#deleterun) - Delete a run
* [updateRun](docs/sdks/experiments/README.md#updaterun) - Update a run
* [listAnnotations](docs/sdks/experiments/README.md#listannotations) - List annotation columns
* [createAnnotation](docs/sdks/experiments/README.md#createannotation) - Add an annotation column
* [deleteAnnotation](docs/sdks/experiments/README.md#deleteannotation) - Remove an annotation column
* [updateAnnotation](docs/sdks/experiments/README.md#updateannotation) - Update annotation column metadata
* [patchAnnotationCell](docs/sdks/experiments/README.md#patchannotationcell) - Set an annotation cell
* [cancelRun](docs/sdks/experiments/README.md#cancelrun) - Cancel a run
* [updateRunColumnLayout](docs/sdks/experiments/README.md#updateruncolumnlayout) - Update column layout
* [listEvals](docs/sdks/experiments/README.md#listevals) - List eval columns
* [createEval](docs/sdks/experiments/README.md#createeval) - Add an eval column
* [deleteEval](docs/sdks/experiments/README.md#deleteeval) - Remove an eval column
* [executeRun](docs/sdks/experiments/README.md#executerun) - Execute a run
* [getRunMetrics](docs/sdks/experiments/README.md#getrunmetrics) - Get run metrics
* [queryRun](docs/sdks/experiments/README.md#queryrun) - Query run cells
* [deleteRows](docs/sdks/experiments/README.md#deleterows) - Delete rows
* [duplicateRow](docs/sdks/experiments/README.md#duplicaterow) - Duplicate a row
* [listTasks](docs/sdks/experiments/README.md#listtasks) - List task columns
* [createTask](docs/sdks/experiments/README.md#createtask) - Add a task column
* [deleteTask](docs/sdks/experiments/README.md#deletetask) - Delete a task column
* [updateTask](docs/sdks/experiments/README.md#updatetask) - Update a task column
* [exportRun](docs/sdks/experiments/README.md#exportrun) - Export a run

### [Feedback](docs/sdks/feedback/README.md)

* [~~create~~](docs/sdks/feedback/README.md#create) - Submit feedback :warning: **Deprecated**
* [remove](docs/sdks/feedback/README.md#remove) - Remove feedback
* [submit](docs/sdks/feedback/README.md#submit) - Submit feedback

### [Files](docs/sdks/files/README.md)

* [list](docs/sdks/files/README.md#list) - List all files
* [create](docs/sdks/files/README.md#create) - Upload a file
* [getContent](docs/sdks/files/README.md#getcontent) - Download file content
* [get](docs/sdks/files/README.md#get) - Retrieve a file
* [delete](docs/sdks/files/README.md#delete) - Delete a file
* [update](docs/sdks/files/README.md#update) - Update a file

### [FileSystems](docs/sdks/filesystems/README.md)

* [list](docs/sdks/filesystems/README.md#list) - List file systems
* [create](docs/sdks/filesystems/README.md#create) - Create file system
* [retrieve](docs/sdks/filesystems/README.md#retrieve) - Retrieve file system
* [delete](docs/sdks/filesystems/README.md#delete) - Delete file system
* [update](docs/sdks/filesystems/README.md#update) - Update file system
* [listFiles](docs/sdks/filesystems/README.md#listfiles) - List files
* [deleteFile](docs/sdks/filesystems/README.md#deletefile) - Delete file
* [moveFile](docs/sdks/filesystems/README.md#movefile) - Move file
* [statFile](docs/sdks/filesystems/README.md#statfile) - Stat file
* [createFolder](docs/sdks/filesystems/README.md#createfolder) - Create folder

### [GuardrailRules](docs/sdks/guardrailrules/README.md)

* [list](docs/sdks/guardrailrules/README.md#list) - List guardrail rules
* [create](docs/sdks/guardrailrules/README.md#create) - Create a guardrail rule
* [listUsedGuardrails](docs/sdks/guardrailrules/README.md#listusedguardrails) - List guardrails used by guardrail rules
* [retrieve](docs/sdks/guardrailrules/README.md#retrieve) - Retrieve a guardrail rule
* [delete](docs/sdks/guardrailrules/README.md#delete) - Delete a guardrail rule
* [update](docs/sdks/guardrailrules/README.md#update) - Update a guardrail rule

### [Hub](docs/sdks/hub/README.md)

* [search](docs/sdks/hub/README.md#search) - Search hub items
* [get](docs/sdks/hub/README.md#get) - Get a hub item

### [Identities](docs/sdks/identities/README.md)

* [list](docs/sdks/identities/README.md#list) - List identities
* [create](docs/sdks/identities/README.md#create) - Create an identity
* [retrieve](docs/sdks/identities/README.md#retrieve) - Retrieve an identity
* [delete](docs/sdks/identities/README.md#delete) - Delete an identity
* [update](docs/sdks/identities/README.md#update) - Update an identity

### [Insights](docs/sdks/insights/README.md)

* [list](docs/sdks/insights/README.md#list) - List insights
* [create](docs/sdks/insights/README.md#create) - Create an insight
* [get](docs/sdks/insights/README.md#get) - Retrieve an insight
* [delete](docs/sdks/insights/README.md#delete) - Delete an insight
* [update](docs/sdks/insights/README.md#update) - Update an insight
* [listRuns](docs/sdks/insights/README.md#listruns) - List insight runs
* [runAnalysis](docs/sdks/insights/README.md#runanalysis) - Start an insight run
* [getRun](docs/sdks/insights/README.md#getrun) - Retrieve an insight run
* [deleteRun](docs/sdks/insights/README.md#deleterun) - Delete an insight run
* [getRunArtifacts](docs/sdks/insights/README.md#getrunartifacts) - Retrieve insight run artifacts
* [listClusters](docs/sdks/insights/README.md#listclusters) - List insight run clusters
* [getCluster](docs/sdks/insights/README.md#getcluster) - Retrieve an insight run cluster
* [listClusterConversations](docs/sdks/insights/README.md#listclusterconversations) - List conversations in a cluster
* [cancelRun](docs/sdks/insights/README.md#cancelrun) - Cancel an insight run
* [reEvaluateRun](docs/sdks/insights/README.md#reevaluaterun) - Re-evaluate an insight run
* [previewCandidates](docs/sdks/insights/README.md#previewcandidates) - Preview insight candidate traces

### [Knowledge](docs/sdks/knowledge/README.md)

* [list](docs/sdks/knowledge/README.md#list) - List all knowledge bases
* [create](docs/sdks/knowledge/README.md#create) - Create a knowledge base
* [retrieve](docs/sdks/knowledge/README.md#retrieve) - Retrieve a knowledge base
* [delete](docs/sdks/knowledge/README.md#delete) - Delete a knowledge base
* [update](docs/sdks/knowledge/README.md#update) - Update a knowledge base
* [listDatasources](docs/sdks/knowledge/README.md#listdatasources) - List all datasources
* [createDatasource](docs/sdks/knowledge/README.md#createdatasource) - Create a new datasource
* [previewChunks](docs/sdks/knowledge/README.md#previewchunks) - Preview datasource chunks
* [retrieveDatasource](docs/sdks/knowledge/README.md#retrievedatasource) - Retrieve a datasource
* [deleteDatasource](docs/sdks/knowledge/README.md#deletedatasource) - Delete a datasource
* [updateDatasource](docs/sdks/knowledge/README.md#updatedatasource) - Update a datasource
* [listChunks](docs/sdks/knowledge/README.md#listchunks) - List all chunks for a datasource
* [createChunks](docs/sdks/knowledge/README.md#createchunks) - Create chunks for a datasource
* [deleteChunks](docs/sdks/knowledge/README.md#deletechunks) - Delete multiple chunks
* [getChunksCount](docs/sdks/knowledge/README.md#getchunkscount) - Get chunks total count
* [listChunksPaginated](docs/sdks/knowledge/README.md#listchunkspaginated) - List chunks with offset-based pagination
* [retrieveChunk](docs/sdks/knowledge/README.md#retrievechunk) - Retrieve a chunk
* [deleteChunk](docs/sdks/knowledge/README.md#deletechunk) - Delete a chunk
* [updateChunk](docs/sdks/knowledge/README.md#updatechunk) - Update a chunk
* [toggleChunk](docs/sdks/knowledge/README.md#togglechunk) - Set a chunk's enabled status
* [retrieveProcessingStatus](docs/sdks/knowledge/README.md#retrieveprocessingstatus) - Retrieve datasource processing status
* [search](docs/sdks/knowledge/README.md#search) - Search knowledge base
* [retrieveFileUrl](docs/sdks/knowledge/README.md#retrievefileurl) - Retrieve a file upload URL

### [Live](docs/sdks/live/README.md)

* [createSession](docs/sdks/live/README.md#createsession) - Create a Live WebRTC session

### [Logs](docs/sdks/logs/README.md)

* [aggregate](docs/sdks/logs/README.md#aggregate) - Aggregate logs
* [listFacets](docs/sdks/logs/README.md#listfacets) - List log facets
* [listFacetValues](docs/sdks/logs/README.md#listfacetvalues) - List facet values
* [listFields](docs/sdks/logs/README.md#listfields) - List log fields
* [findPatterns](docs/sdks/logs/README.md#findpatterns) - Find log patterns
* [query](docs/sdks/logs/README.md#query) - Query logs with OQL
* [search](docs/sdks/logs/README.md#search) - Search logs
* [get](docs/sdks/logs/README.md#get) - Get a single log
* [context](docs/sdks/logs/README.md#context) - Get surrounding log context
* [listTraceLogs](docs/sdks/logs/README.md#listtracelogs) - List logs for a trace

### [ManagementKeys](docs/sdks/managementkeys/README.md)

* [list](docs/sdks/managementkeys/README.md#list) - List management keys
* [create](docs/sdks/managementkeys/README.md#create) - Create a new management key
* [listCapabilities](docs/sdks/managementkeys/README.md#listcapabilities) - List management capability catalog
* [get](docs/sdks/managementkeys/README.md#get) - Retrieve a management key
* [delete](docs/sdks/managementkeys/README.md#delete) - Delete a management key
* [update](docs/sdks/managementkeys/README.md#update) - Update a management key

### [McpGatewayClients](docs/sdks/mcpgatewayclients/README.md)

* [list](docs/sdks/mcpgatewayclients/README.md#list) - List MCP gateway clients
* [revoke](docs/sdks/mcpgatewayclients/README.md#revoke) - Revoke an MCP gateway client

### [McpGatewayPolicies](docs/sdks/mcpgatewaypolicies/README.md)

* [list](docs/sdks/mcpgatewaypolicies/README.md#list) - List MCP gateway policies
* [create](docs/sdks/mcpgatewaypolicies/README.md#create) - Create an MCP gateway policy
* [delete](docs/sdks/mcpgatewaypolicies/README.md#delete) - Delete an MCP gateway policy
* [update](docs/sdks/mcpgatewaypolicies/README.md#update) - Update an MCP gateway policy
* [test](docs/sdks/mcpgatewaypolicies/README.md#test) - Test MCP gateway policies

### [McpGateways](docs/sdks/mcpgateways/README.md)

* [list](docs/sdks/mcpgateways/README.md#list) - List MCP gateways
* [create](docs/sdks/mcpgateways/README.md#create) - Create an MCP gateway
* [listTools](docs/sdks/mcpgateways/README.md#listtools) - List exposed tools for a gateway
* [retrieve](docs/sdks/mcpgateways/README.md#retrieve) - Retrieve an MCP gateway
* [delete](docs/sdks/mcpgateways/README.md#delete) - Delete an MCP gateway
* [update](docs/sdks/mcpgateways/README.md#update) - Update an MCP gateway

### [McpServerConnections](docs/sdks/mcpserverconnections/README.md)

* [list](docs/sdks/mcpserverconnections/README.md#list) - List MCP server connections
* [revoke](docs/sdks/mcpserverconnections/README.md#revoke) - Revoke an MCP server connection

### [McpServers](docs/sdks/mcpservers/README.md)

* [list](docs/sdks/mcpservers/README.md#list) - List MCP servers
* [create](docs/sdks/mcpservers/README.md#create) - Create an MCP server
* [retrieve](docs/sdks/mcpservers/README.md#retrieve) - Retrieve an MCP server
* [delete](docs/sdks/mcpservers/README.md#delete) - Delete an MCP server
* [update](docs/sdks/mcpservers/README.md#update) - Update an MCP server
* [sync](docs/sdks/mcpservers/README.md#sync) - Sync an MCP server

### [MemoryStores](docs/sdks/memorystores/README.md)

* [list](docs/sdks/memorystores/README.md#list) - List memory stores
* [create](docs/sdks/memorystores/README.md#create) - Create memory store
* [retrieve](docs/sdks/memorystores/README.md#retrieve) - Retrieve memory store
* [delete](docs/sdks/memorystores/README.md#delete) - Delete memory store
* [update](docs/sdks/memorystores/README.md#update) - Update memory store
* [listMemories](docs/sdks/memorystores/README.md#listmemories) - List all memories
* [createMemory](docs/sdks/memorystores/README.md#creatememory) - Create a new memory
* [retrieveMemory](docs/sdks/memorystores/README.md#retrievememory) - Retrieve a specific memory
* [deleteMemory](docs/sdks/memorystores/README.md#deletememory) - Delete a specific memory
* [updateMemory](docs/sdks/memorystores/README.md#updatememory) - Update a specific memory
* [listDocuments](docs/sdks/memorystores/README.md#listdocuments) - List all documents for a memory
* [createDocument](docs/sdks/memorystores/README.md#createdocument) - Create a new memory document
* [retrieveDocument](docs/sdks/memorystores/README.md#retrievedocument) - Retrieve a specific memory document
* [deleteDocument](docs/sdks/memorystores/README.md#deletedocument) - Delete a specific memory document
* [updateDocument](docs/sdks/memorystores/README.md#updatedocument) - Update a specific memory document

### [ModelCatalog](docs/sdks/modelcatalog/README.md)

* [list](docs/sdks/modelcatalog/README.md#list) - List the model catalog
* [listOfferings](docs/sdks/modelcatalog/README.md#listofferings) - List model catalog offerings
* [get](docs/sdks/modelcatalog/README.md#get) - Retrieve a model catalog entry

### [ModelFusions](docs/sdks/modelfusions/README.md)

* [list](docs/sdks/modelfusions/README.md#list) - List Model Fusions
* [create](docs/sdks/modelfusions/README.md#create) - Create a Model Fusion
* [get](docs/sdks/modelfusions/README.md#get) - Retrieve a Model Fusion
* [update](docs/sdks/modelfusions/README.md#update) - Replace a Model Fusion configuration
* [delete](docs/sdks/modelfusions/README.md#delete) - Delete a Model Fusion
* [setEnabled](docs/sdks/modelfusions/README.md#setenabled) - Enable or disable a Model Fusion

### [Models](docs/sdks/models/README.md)

* [create](docs/sdks/models/README.md#create) - Create custom model
* [createAwsBedrock](docs/sdks/models/README.md#createawsbedrock) - Create AWS Bedrock custom model
* [validateAwsBedrock](docs/sdks/models/README.md#validateawsbedrock) - Validate AWS Bedrock inference profile
* [updateAwsBedrock](docs/sdks/models/README.md#updateawsbedrock) - Update AWS Bedrock custom model
* [azureFoundryDeployments](docs/sdks/models/README.md#azurefoundrydeployments) - List Azure Foundry deployments under a resource
* [importLitellm](docs/sdks/models/README.md#importlitellm) - Import models from LiteLLM
* [listLitellm](docs/sdks/models/README.md#listlitellm) - List models from configured LiteLLM instance
* [createOpenaiLike](docs/sdks/models/README.md#createopenailike) - Create OpenAI-compatible custom model
* [updateOpenaiLike](docs/sdks/models/README.md#updateopenailike) - Update OpenAI-compatible custom model
* [validate](docs/sdks/models/README.md#validate) - Validate model endpoint
* [createVertex](docs/sdks/models/README.md#createvertex) - Create Vertex AI custom model
* [delete](docs/sdks/models/README.md#delete) - Delete custom model
* [update](docs/sdks/models/README.md#update) - Update custom model
* [enable](docs/sdks/models/README.md#enable) - Enable model for workspace
* [disable](docs/sdks/models/README.md#disable) - Disable model for workspace
* [list](docs/sdks/models/README.md#list) - List models
* [retrieve](docs/sdks/models/README.md#retrieve) - Retrieve model

### [Monitors](docs/sdks/monitors/README.md)

* [list](docs/sdks/monitors/README.md#list) - List monitors
* [create](docs/sdks/monitors/README.md#create) - Create a monitor
* [listPresets](docs/sdks/monitors/README.md#listpresets) - List monitor presets
* [get](docs/sdks/monitors/README.md#get) - Retrieve a monitor
* [delete](docs/sdks/monitors/README.md#delete) - Delete a monitor
* [update](docs/sdks/monitors/README.md#update) - Update a monitor

### [Notifiers](docs/sdks/notifiers/README.md)

* [list](docs/sdks/notifiers/README.md#list) - List notifiers
* [create](docs/sdks/notifiers/README.md#create) - Create a notifier
* [get](docs/sdks/notifiers/README.md#get) - Retrieve a notifier
* [delete](docs/sdks/notifiers/README.md#delete) - Delete a notifier
* [update](docs/sdks/notifiers/README.md#update) - Update a notifier

### [Pii](docs/sdks/pii/README.md)

* [capabilities](docs/sdks/pii/README.md#capabilities) - Get PII capabilities
* [detect](docs/sdks/pii/README.md#detect) - Detect PII
* [redact](docs/sdks/pii/README.md#redact) - Redact PII
* [restore](docs/sdks/pii/README.md#restore) - Restore redacted text

### [Projects](docs/sdks/projects/README.md)

* [list](docs/sdks/projects/README.md#list) - List all projects
* [create](docs/sdks/projects/README.md#create) - Create a new project
* [get](docs/sdks/projects/README.md#get) - Retrieve a project
* [delete](docs/sdks/projects/README.md#delete) - Delete a project
* [update](docs/sdks/projects/README.md#update) - Update a project

### [Prompts](docs/sdks/prompts/README.md)

* [list](docs/sdks/prompts/README.md#list) - List all prompts
* [create](docs/sdks/prompts/README.md#create) - Create a prompt
* [retrieve](docs/sdks/prompts/README.md#retrieve) - Retrieve a prompt
* [update](docs/sdks/prompts/README.md#update) - Update a prompt
* [delete](docs/sdks/prompts/README.md#delete) - Delete a prompt
* [listVersions](docs/sdks/prompts/README.md#listversions) - List all prompt versions
* [getVersion](docs/sdks/prompts/README.md#getversion) - Retrieve a prompt version

### [Realtime.Models](docs/sdks/orqmodels/README.md)

* [list](docs/sdks/orqmodels/README.md#list) - List realtime models
* [retrieve](docs/sdks/orqmodels/README.md#retrieve) - Retrieve a realtime model

### [Reporting](docs/sdks/reporting/README.md)

* [query](docs/sdks/reporting/README.md#query) - Query reporting metrics

### [Responses](docs/sdks/responses/README.md)

* [compact](docs/sdks/responses/README.md#compact) - Compact response
* [create](docs/sdks/responses/README.md#create) - Create response
* [delete](docs/sdks/responses/README.md#delete) - Delete response
* [get](docs/sdks/responses/README.md#get) - Retrieve response
* [listInputItems](docs/sdks/responses/README.md#listinputitems) - List response input items

### [Router](docs/sdks/router/README.md)

* [ocr](docs/sdks/router/README.md#ocr) - **Legacy.** Use `POST /v3/router/ocr` instead. Extracts text content while maintaining document structure and hierarchy.

#### [Router.Audio.Speech](docs/sdks/speech/README.md)

* [create](docs/sdks/speech/README.md#create) - Create speech

#### [Router.Audio.Transcriptions](docs/sdks/transcriptions/README.md)

* [create](docs/sdks/transcriptions/README.md#create) - Create transcription

#### [Router.Audio.Translations](docs/sdks/translations/README.md)

* [create](docs/sdks/translations/README.md#create) - Create translation

#### [Router.Chat.Completions](docs/sdks/orqcompletions/README.md)

* [create](docs/sdks/orqcompletions/README.md#create) - Create chat completion

#### [~~Router.Classify~~](docs/sdks/classify/README.md)

* [~~create~~](docs/sdks/classify/README.md#create) - Classify :warning: **Deprecated**

#### [Router.Completions](docs/sdks/completions/README.md)

* [create](docs/sdks/completions/README.md#create) - Create completion

#### [Router.Decisions](docs/sdks/decisions/README.md)

* [create](docs/sdks/decisions/README.md#create) - Decisions

#### [Router.Embeddings](docs/sdks/embeddings/README.md)

* [create](docs/sdks/embeddings/README.md#create) - Create embeddings

#### [Router.Images.Edits](docs/sdks/edits/README.md)

* [create](docs/sdks/edits/README.md#create) - Create image edit

#### [Router.Images.Generations](docs/sdks/generations/README.md)

* [create](docs/sdks/generations/README.md#create) - Create image

#### [Router.Images.Variations](docs/sdks/variations/README.md)

* [create](docs/sdks/variations/README.md#create) - Create image variation

#### [Router.Moderations](docs/sdks/moderations/README.md)

* [create](docs/sdks/moderations/README.md#create) - Create moderation

#### [Router.Rerank](docs/sdks/rerank/README.md)

* [create](docs/sdks/rerank/README.md#create) - Create rerank

### [RoutingRules](docs/sdks/routingrules/README.md)

* [list](docs/sdks/routingrules/README.md#list) - List routing rules
* [create](docs/sdks/routingrules/README.md#create) - Create a routing rule
* [listUsedModels](docs/sdks/routingrules/README.md#listusedmodels) - List models used by routing rules
* [retrieve](docs/sdks/routingrules/README.md#retrieve) - Retrieve a routing rule
* [delete](docs/sdks/routingrules/README.md#delete) - Delete a routing rule
* [update](docs/sdks/routingrules/README.md#update) - Update a routing rule

### [Sandboxes](docs/sdks/sandboxes/README.md)

* [list](docs/sdks/sandboxes/README.md#list) - List sandboxes
* [create](docs/sdks/sandboxes/README.md#create) - Create sandbox
* [listImages](docs/sdks/sandboxes/README.md#listimages) - List sandbox images
* [getLimits](docs/sdks/sandboxes/README.md#getlimits) - Get sandbox limits
* [get](docs/sdks/sandboxes/README.md#get) - Get sandbox
* [delete](docs/sdks/sandboxes/README.md#delete) - Delete sandbox
* [update](docs/sdks/sandboxes/README.md#update) - Update sandbox
* [listCommands](docs/sdks/sandboxes/README.md#listcommands) - List command history
* [runCommand](docs/sdks/sandboxes/README.md#runcommand) - Run a command
* [getCommand](docs/sdks/sandboxes/README.md#getcommand) - Get command status and output
* [cancelCommand](docs/sdks/sandboxes/README.md#cancelcommand) - Cancel a command
* [writeCommandInput](docs/sdks/sandboxes/README.md#writecommandinput) - Write command input
* [readFile](docs/sdks/sandboxes/README.md#readfile) - Read a file
* [writeFileJson](docs/sdks/sandboxes/README.md#writefilejson) - Write a file
* [writeFileRaw](docs/sdks/sandboxes/README.md#writefileraw) - Write a file
* [deleteFile](docs/sdks/sandboxes/README.md#deletefile) - Delete a file or empty directory
* [listFiles](docs/sdks/sandboxes/README.md#listfiles) - List a directory
* [createDirectory](docs/sdks/sandboxes/README.md#createdirectory) - Create a directory
* [getFileInfo](docs/sdks/sandboxes/README.md#getfileinfo) - Get file details
* [resume](docs/sdks/sandboxes/README.md#resume) - Resume sandbox
* [stop](docs/sdks/sandboxes/README.md#stop) - Stop sandbox
* [getUsage](docs/sdks/sandboxes/README.md#getusage) - Get sandbox usage

### [~~Schedules~~](docs/sdks/schedules/README.md)

* [~~list~~](docs/sdks/schedules/README.md#list) - List schedules :warning: **Deprecated**
* [~~create~~](docs/sdks/schedules/README.md#create) - Create schedule :warning: **Deprecated**
* [~~delete~~](docs/sdks/schedules/README.md#delete) - Delete schedule :warning: **Deprecated**
* [~~retrieve~~](docs/sdks/schedules/README.md#retrieve) - Retrieve schedule :warning: **Deprecated**
* [~~update~~](docs/sdks/schedules/README.md#update) - Update schedule :warning: **Deprecated**
* [~~trigger~~](docs/sdks/schedules/README.md#trigger) - Trigger schedule execution :warning: **Deprecated**

### [Sessions](docs/sdks/sessions/README.md)

* [create](docs/sdks/sessions/README.md#create) - Create trace thread
* [getCount](docs/sdks/sessions/README.md#getcount) - Get thread count
* [list](docs/sdks/sessions/README.md#list) - List trace threads
* [listTags](docs/sdks/sessions/README.md#listtags) - List thread tags
* [get](docs/sdks/sessions/README.md#get) - Get trace thread
* [delete](docs/sdks/sessions/README.md#delete) - Delete trace thread
* [update](docs/sdks/sessions/README.md#update) - Update trace thread

### [Skills](docs/sdks/skills/README.md)

* [list](docs/sdks/skills/README.md#list) - List all skills
* [create](docs/sdks/skills/README.md#create) - Create a new skill
* [importBundle](docs/sdks/skills/README.md#importbundle) - Import a skill bundle
* [importFromRepository](docs/sdks/skills/README.md#importfromrepository) - Import a skill from a repository
* [get](docs/sdks/skills/README.md#get) - Retrieve a skill
* [delete](docs/sdks/skills/README.md#delete) - Delete a skill
* [update](docs/sdks/skills/README.md#update) - Update a skill
* [replaceBundle](docs/sdks/skills/README.md#replacebundle) - Replace a skill bundle
* [putFile](docs/sdks/skills/README.md#putfile) - Add or replace a skill file
* [renameFile](docs/sdks/skills/README.md#renamefile) - Rename a skill file
* [saveFiles](docs/sdks/skills/README.md#savefiles) - Save skill files atomically
* [listVersions](docs/sdks/skills/README.md#listversions) - List skill versions
* [exportBundle](docs/sdks/skills/README.md#exportbundle) - Export a skill bundle
* [restoreVersion](docs/sdks/skills/README.md#restoreversion) - Restore a skill version
* [deleteFile](docs/sdks/skills/README.md#deletefile) - Delete a skill file
* [getFileContent](docs/sdks/skills/README.md#getfilecontent) - Get a presigned URL for a skill file

### [SmartRouters](docs/sdks/smartrouters/README.md)

* [list](docs/sdks/smartrouters/README.md#list) - List Smart Routers
* [create](docs/sdks/smartrouters/README.md#create) - Create a Smart Router
* [get](docs/sdks/smartrouters/README.md#get) - Retrieve a Smart Router
* [delete](docs/sdks/smartrouters/README.md#delete) - Delete a Smart Router
* [update](docs/sdks/smartrouters/README.md#update) - Update a Smart Router

### [Telemetry](docs/sdks/telemetry/README.md)

* [listCapabilities](docs/sdks/telemetry/README.md#listcapabilities) - List telemetry capabilities
* [listFacetValues](docs/sdks/telemetry/README.md#listfacetvalues) - List telemetry facet values
* [query](docs/sdks/telemetry/README.md#query) - Query telemetry

### [TelemetryDestinations](docs/sdks/telemetrydestinations/README.md)

* [list](docs/sdks/telemetrydestinations/README.md#list) - List OpenTelemetry destinations
* [create](docs/sdks/telemetrydestinations/README.md#create) - Create an OpenTelemetry destination
* [get](docs/sdks/telemetrydestinations/README.md#get) - Retrieve an OpenTelemetry destination
* [update](docs/sdks/telemetrydestinations/README.md#update) - Update an OpenTelemetry destination
* [delete](docs/sdks/telemetrydestinations/README.md#delete) - Delete an OpenTelemetry destination

### [Tools](docs/sdks/tools/README.md)

* [list](docs/sdks/tools/README.md#list) - List tools
* [create](docs/sdks/tools/README.md#create) - Create tool
* [update](docs/sdks/tools/README.md#update) - Update tool
* [delete](docs/sdks/tools/README.md#delete) - Delete tool
* [retrieve](docs/sdks/tools/README.md#retrieve) - Retrieve tool
* [listVersions](docs/sdks/tools/README.md#listversions) - List tool versions
* [getVersion](docs/sdks/tools/README.md#getversion) - Get tool version

### [Traces](docs/sdks/traces/README.md)

* [aggregate](docs/sdks/traces/README.md#aggregate) - Aggregate traces
* [listFacets](docs/sdks/traces/README.md#listfacets) - List trace facets
* [listFacetValues](docs/sdks/traces/README.md#listfacetvalues) - List trace facet values
* [listFields](docs/sdks/traces/README.md#listfields) - List trace fields
* [listFilters](docs/sdks/traces/README.md#listfilters) - List trace filters
* [query](docs/sdks/traces/README.md#query) - Query traces with OQL
* [search](docs/sdks/traces/README.md#search) - Search traces
* [get](docs/sdks/traces/README.md#get) - Get trace
* [getConversation](docs/sdks/traces/README.md#getconversation) - Get trace conversation
* [listSpans](docs/sdks/traces/README.md#listspans) - List trace spans
* [getSpan](docs/sdks/traces/README.md#getspan) - Get trace span
* [evaluateSpan](docs/sdks/traces/README.md#evaluatespan) - Evaluate a trace span

### [Users](docs/sdks/users/README.md)

* [list](docs/sdks/users/README.md#list) - List workspace users
* [get](docs/sdks/users/README.md#get) - Retrieve a workspace user
* [delete](docs/sdks/users/README.md#delete) - Delete a workspace user
* [update](docs/sdks/users/README.md#update) - Update a workspace user
* [create](docs/sdks/users/README.md#create) - Create or add workspace users

### [Views](docs/sdks/views/README.md)

* [list](docs/sdks/views/README.md#list) - List visible saved views
* [create](docs/sdks/views/README.md#create) - Create a saved view
* [get](docs/sdks/views/README.md#get) - Retrieve a saved view
* [delete](docs/sdks/views/README.md#delete) - Delete a saved view
* [update](docs/sdks/views/README.md#update) - Update a saved view

### [VirtualModels](docs/sdks/virtualmodels/README.md)

* [list](docs/sdks/virtualmodels/README.md#list) - List virtual models
* [create](docs/sdks/virtualmodels/README.md#create) - Create a virtual model
* [get](docs/sdks/virtualmodels/README.md#get) - Get a virtual model
* [delete](docs/sdks/virtualmodels/README.md#delete) - Delete a virtual model
* [update](docs/sdks/virtualmodels/README.md#update) - Update a virtual model

### [Webhooks](docs/sdks/webhooks/README.md)

* [list](docs/sdks/webhooks/README.md#list) - List webhooks
* [create](docs/sdks/webhooks/README.md#create) - Create a webhook
* [count](docs/sdks/webhooks/README.md#count) - Count webhooks
* [~~query~~](docs/sdks/webhooks/README.md#query) - Query webhooks :warning: **Deprecated**
* [generateSecret](docs/sdks/webhooks/README.md#generatesecret) - Generate a webhook secret
* [get](docs/sdks/webhooks/README.md#get) - Retrieve a webhook
* [delete](docs/sdks/webhooks/README.md#delete) - Delete a webhook
* [update](docs/sdks/webhooks/README.md#update) - Update a webhook

### [Websearch](docs/sdks/websearch/README.md)

* [search](docs/sdks/websearch/README.md#search) - Search the web with a selected provider

### [Workspaces](docs/sdks/workspaces/README.md)

* [list](docs/sdks/workspaces/README.md#list) - List workspaces
* [get](docs/sdks/workspaces/README.md#get) - Retrieve a workspace
* [update](docs/sdks/workspaces/README.md#update) - Update a workspace

### [WorkspaceSecurity](docs/sdks/workspacesecurity/README.md)

* [listDomains](docs/sdks/workspacesecurity/README.md#listdomains) - List verified domains
* [createDomain](docs/sdks/workspacesecurity/README.md#createdomain) - Add a domain
* [deleteDomain](docs/sdks/workspacesecurity/README.md#deletedomain) - Delete a domain
* [verifyDomain](docs/sdks/workspacesecurity/README.md#verifydomain) - Verify a domain
* [getIPAllowlist](docs/sdks/workspacesecurity/README.md#getipallowlist) - Retrieve the IP allowlist
* [updateIPAllowlist](docs/sdks/workspacesecurity/README.md#updateipallowlist) - Enable or disable the IP allowlist
* [addIPRange](docs/sdks/workspacesecurity/README.md#addiprange) - Add an IP range
* [deleteIPRange](docs/sdks/workspacesecurity/README.md#deleteiprange) - Delete an IP range

### [WorkspaceSettings](docs/sdks/workspacesettings/README.md)

* [get](docs/sdks/workspacesettings/README.md#get) - Retrieve workspace settings
* [update](docs/sdks/workspacesettings/README.md#update) - Update workspace settings

</details>
<!-- End Available Resources and Operations [operations] -->

<!-- Start Standalone functions [standalone-funcs] -->
## Standalone functions

All the methods listed above are available as standalone functions. These
functions are ideal for use in applications running in the browser, serverless
runtimes or other environments where application bundle size is a primary
concern. When using a bundler to build your application, all unused
functionality will be either excluded from the final bundle or tree-shaken away.

To read more about standalone functions, check [FUNCTIONS.md](./FUNCTIONS.md).

<details>

<summary>Available standalone functions</summary>

- [`agentDeploymentsCreate`](docs/sdks/agentdeployments/README.md#create) - CreateAgentDeployment
- [`agentDeploymentsDelete`](docs/sdks/agentdeployments/README.md#delete) - DeleteAgentDeployment
- [`agentDeploymentsList`](docs/sdks/agentdeployments/README.md#list) - ListAgentDeployments
- [`agentDeploymentsListRuns`](docs/sdks/agentdeployments/README.md#listruns) - ListAgentDeploymentRuns
- [`agentDeploymentsRetrieve`](docs/sdks/agentdeployments/README.md#retrieve) - GetAgentDeployment
- [`agentDeploymentsRetrieveRun`](docs/sdks/agentdeployments/README.md#retrieverun) - GetAgentDeploymentRun
- [`agentDeploymentsRun`](docs/sdks/agentdeployments/README.md#run) - RunAgentDeployment
- [`agentDeploymentsUpdate`](docs/sdks/agentdeployments/README.md#update) - UpdateAgentDeployment
- [`agentsCreate`](docs/sdks/agents/README.md#create) - Create agent
- [`agentsDelete`](docs/sdks/agents/README.md#delete) - Delete agent
- [`agentsExternalCreate`](docs/sdks/external/README.md#create) - Create external agent
- [`agentsExternalDelete`](docs/sdks/external/README.md#delete) - Delete external agent
- [`agentsExternalList`](docs/sdks/external/README.md#list) - List external agents
- [`agentsExternalRefreshCard`](docs/sdks/external/README.md#refreshcard) - Refresh external agent card
- [`agentsExternalRetrieve`](docs/sdks/external/README.md#retrieve) - Retrieve external agent
- [`agentsExternalTestConnection`](docs/sdks/external/README.md#testconnection) - Test external agent connection
- [`agentsExternalUpdate`](docs/sdks/external/README.md#update) - Update external agent
- [`agentsList`](docs/sdks/agents/README.md#list) - List agents
- [`agentsRetrieve`](docs/sdks/agents/README.md#retrieve) - Retrieve agent
- [`agentsUpdate`](docs/sdks/agents/README.md#update) - Update agent
- [`alertsCreate`](docs/sdks/alerts/README.md#create) - Create an alert
- [`alertsDelete`](docs/sdks/alerts/README.md#delete) - Delete an alert
- [`alertsGet`](docs/sdks/alerts/README.md#get) - Retrieve an alert
- [`alertsList`](docs/sdks/alerts/README.md#list) - List alerts
- [`alertsListTriggerEvents`](docs/sdks/alerts/README.md#listtriggerevents) - List alert trigger events
- [`alertsListTriggers`](docs/sdks/alerts/README.md#listtriggers) - List alert triggers
- [`alertsUpdate`](docs/sdks/alerts/README.md#update) - Update an alert
- [`annotationDefinitionsCreate`](docs/sdks/annotationdefinitions/README.md#create) - Create an annotation definition
- [`annotationDefinitionsDelete`](docs/sdks/annotationdefinitions/README.md#delete) - Delete an annotation definition
- [`annotationDefinitionsGet`](docs/sdks/annotationdefinitions/README.md#get) - Retrieve an annotation definition
- [`annotationDefinitionsList`](docs/sdks/annotationdefinitions/README.md#list) - List annotation definitions
- [`annotationDefinitionsUpdate`](docs/sdks/annotationdefinitions/README.md#update) - Update an annotation definition
- [`annotationQueuesAddItems`](docs/sdks/annotationqueues/README.md#additems) - Add items to an annotation queue
- [`annotationQueuesClear`](docs/sdks/annotationqueues/README.md#clear) - Clear an annotation queue
- [`annotationQueuesCreate`](docs/sdks/annotationqueues/README.md#create) - Create an annotation queue
- [`annotationQueuesDelete`](docs/sdks/annotationqueues/README.md#delete) - Delete an annotation queue
- [`annotationQueuesList`](docs/sdks/annotationqueues/README.md#list) - List annotation queues
- [`annotationQueuesListItems`](docs/sdks/annotationqueues/README.md#listitems) - Query items from an annotation queue
- [`annotationQueuesRemoveItems`](docs/sdks/annotationqueues/README.md#removeitems) - Remove items from an annotation queue
- [`annotationQueuesRetrieve`](docs/sdks/annotationqueues/README.md#retrieve) - Retrieve an annotation queue
- [`annotationQueuesRetrieveItem`](docs/sdks/annotationqueues/README.md#retrieveitem) - Retrieve an annotation queue item
- [`annotationQueuesUpdate`](docs/sdks/annotationqueues/README.md#update) - Update an annotation queue
- [`annotationsCreate`](docs/sdks/annotations/README.md#create) - Annotate a span
- [`annotationsDelete`](docs/sdks/annotations/README.md#delete) - Remove an annotation from a span
- [`anthropicCountTokens`](docs/sdks/anthropic/README.md#counttokens) - Count message tokens
- [`anthropicCreate`](docs/sdks/anthropic/README.md#create) - Create a message
- [`anthropicList`](docs/sdks/anthropic/README.md#list) - List models
- [`anthropicRetrieve`](docs/sdks/anthropic/README.md#retrieve) - Retrieve a model
- [`apiKeysCreate`](docs/sdks/apikeys/README.md#create) - Create a new API key
- [`apiKeysDelete`](docs/sdks/apikeys/README.md#delete) - Delete an API key
- [`apiKeysGet`](docs/sdks/apikeys/README.md#get) - Retrieve an API key
- [`apiKeysList`](docs/sdks/apikeys/README.md#list) - List API keys
- [`apiKeysListCapabilities`](docs/sdks/apikeys/README.md#listcapabilities) - List capability catalog
- [`apiKeysUpdate`](docs/sdks/apikeys/README.md#update) - Update an API key
- [`auditLogDestinationsCreate`](docs/sdks/auditlogdestinations/README.md#create) - Create an audit log destination
- [`auditLogDestinationsDelete`](docs/sdks/auditlogdestinations/README.md#delete) - Delete an audit log destination
- [`auditLogDestinationsGet`](docs/sdks/auditlogdestinations/README.md#get) - Retrieve an audit log destination
- [`auditLogDestinationsList`](docs/sdks/auditlogdestinations/README.md#list) - List audit log destinations
- [`auditLogDestinationsListDeliveries`](docs/sdks/auditlogdestinations/README.md#listdeliveries) - List deliveries
- [`auditLogDestinationsReplay`](docs/sdks/auditlogdestinations/README.md#replay) - Replay audit events
- [`auditLogDestinationsRotateSecret`](docs/sdks/auditlogdestinations/README.md#rotatesecret) - Rotate the signing secret
- [`auditLogDestinationsTest`](docs/sdks/auditlogdestinations/README.md#test) - Send a test event
- [`auditLogDestinationsUpdate`](docs/sdks/auditlogdestinations/README.md#update) - Update an audit log destination
- [`batchesCancel`](docs/sdks/batches/README.md#cancel) - Cancel batch
- [`batchesCreate`](docs/sdks/batches/README.md#create) - Create batch
- [`batchesDownloadResults`](docs/sdks/batches/README.md#downloadresults) - Download batch results
- [`batchesList`](docs/sdks/batches/README.md#list) - List batches
- [`batchesRetrieve`](docs/sdks/batches/README.md#retrieve) - Retrieve batch
- [`budgetsCreate`](docs/sdks/budgets/README.md#create) - Create a new budget
- [`budgetsDelete`](docs/sdks/budgets/README.md#delete) - Delete a budget
- [`budgetsGet`](docs/sdks/budgets/README.md#get) - Retrieve a budget
- [`budgetsList`](docs/sdks/budgets/README.md#list) - List budgets
- [`budgetsResetConsumption`](docs/sdks/budgets/README.md#resetconsumption) - Reset budget consumption
- [`budgetsUpdate`](docs/sdks/budgets/README.md#update) - Update a budget
- [`chunkingParse`](docs/sdks/chunking/README.md#parse) - Parse text
- [`datasetsClear`](docs/sdks/datasets/README.md#clear) - Delete all datapoints
- [`datasetsCreate`](docs/sdks/datasets/README.md#create) - Create a dataset
- [`datasetsCreateDatapoint`](docs/sdks/datasets/README.md#createdatapoint) - Create datapoints
- [`datasetsCreateDatapoints`](docs/sdks/datasets/README.md#createdatapoints) - Create multiple datapoints
- [`datasetsDelete`](docs/sdks/datasets/README.md#delete) - Delete a dataset
- [`datasetsDeleteDatapoint`](docs/sdks/datasets/README.md#deletedatapoint) - Delete a datapoint
- [`datasetsDeleteDatapoints`](docs/sdks/datasets/README.md#deletedatapoints) - Delete specific datapoints
- [`datasetsList`](docs/sdks/datasets/README.md#list) - List datasets
- [`datasetsListDatapoints`](docs/sdks/datasets/README.md#listdatapoints) - List datapoints
- [`datasetsRetrieve`](docs/sdks/datasets/README.md#retrieve) - Retrieve a dataset
- [`datasetsRetrieveDatapoint`](docs/sdks/datasets/README.md#retrievedatapoint) - Retrieve a datapoint
- [`datasetsUpdate`](docs/sdks/datasets/README.md#update) - Update a dataset
- [`datasetsUpdateDatapoint`](docs/sdks/datasets/README.md#updatedatapoint) - Update a datapoint
- [`deploymentsGetConfig`](docs/sdks/deployments/README.md#getconfig) - Get config
- [`deploymentsInvoke`](docs/sdks/deployments/README.md#invoke) - Invoke
- [`deploymentsList`](docs/sdks/deployments/README.md#list) - List all deployments
- [`deploymentsListVersions`](docs/sdks/deployments/README.md#listversions) - List deployment versions
- [`deploymentsStream`](docs/sdks/deployments/README.md#stream) - Stream
- [`evalsAll`](docs/sdks/evals/README.md#all) - Get all Evaluators
- [`evalsCreate`](docs/sdks/evals/README.md#create) - Create an Evaluator
- [`evalsDelete`](docs/sdks/evals/README.md#delete) - Delete an Evaluator
- [`evalsGet`](docs/sdks/evals/README.md#get) - Retrieve an Evaluator
- [`evalsGetVersion`](docs/sdks/evals/README.md#getversion) - Get evaluator version
- [`evalsInvoke`](docs/sdks/evals/README.md#invoke) - Invoke a Custom Evaluator
- [`evalsListVersions`](docs/sdks/evals/README.md#listversions) - List evaluator versions
- [`evalsUpdate`](docs/sdks/evals/README.md#update) - Update an Evaluator
- [`experimentsCancelRun`](docs/sdks/experiments/README.md#cancelrun) - Cancel a run
- [`experimentsCreate`](docs/sdks/experiments/README.md#create) - Create an experiment
- [`experimentsCreateAnnotation`](docs/sdks/experiments/README.md#createannotation) - Add an annotation column
- [`experimentsCreateEval`](docs/sdks/experiments/README.md#createeval) - Add an eval column
- [`experimentsCreateRun`](docs/sdks/experiments/README.md#createrun) - Create a run
- [`experimentsCreateTask`](docs/sdks/experiments/README.md#createtask) - Add a task column
- [`experimentsDelete`](docs/sdks/experiments/README.md#delete) - Delete an experiment
- [`experimentsDeleteAnnotation`](docs/sdks/experiments/README.md#deleteannotation) - Remove an annotation column
- [`experimentsDeleteEval`](docs/sdks/experiments/README.md#deleteeval) - Remove an eval column
- [`experimentsDeleteRows`](docs/sdks/experiments/README.md#deleterows) - Delete rows
- [`experimentsDeleteRun`](docs/sdks/experiments/README.md#deleterun) - Delete a run
- [`experimentsDeleteTask`](docs/sdks/experiments/README.md#deletetask) - Delete a task column
- [`experimentsDuplicateRow`](docs/sdks/experiments/README.md#duplicaterow) - Duplicate a row
- [`experimentsExecuteRun`](docs/sdks/experiments/README.md#executerun) - Execute a run
- [`experimentsExportRun`](docs/sdks/experiments/README.md#exportrun) - Export a run
- [`experimentsGet`](docs/sdks/experiments/README.md#get) - Get an experiment
- [`experimentsGetRun`](docs/sdks/experiments/README.md#getrun) - Get a run
- [`experimentsGetRunMetrics`](docs/sdks/experiments/README.md#getrunmetrics) - Get run metrics
- [`experimentsList`](docs/sdks/experiments/README.md#list) - List experiments
- [`experimentsListAnnotations`](docs/sdks/experiments/README.md#listannotations) - List annotation columns
- [`experimentsListEvals`](docs/sdks/experiments/README.md#listevals) - List eval columns
- [`experimentsListRuns`](docs/sdks/experiments/README.md#listruns) - List runs
- [`experimentsListTasks`](docs/sdks/experiments/README.md#listtasks) - List task columns
- [`experimentsPatchAnnotationCell`](docs/sdks/experiments/README.md#patchannotationcell) - Set an annotation cell
- [`experimentsQueryRun`](docs/sdks/experiments/README.md#queryrun) - Query run cells
- [`experimentsUpdate`](docs/sdks/experiments/README.md#update) - Update an experiment
- [`experimentsUpdateAnnotation`](docs/sdks/experiments/README.md#updateannotation) - Update annotation column metadata
- [`experimentsUpdateRun`](docs/sdks/experiments/README.md#updaterun) - Update a run
- [`experimentsUpdateRunColumnLayout`](docs/sdks/experiments/README.md#updateruncolumnlayout) - Update column layout
- [`experimentsUpdateTask`](docs/sdks/experiments/README.md#updatetask) - Update a task column
- [`feedbackRemove`](docs/sdks/feedback/README.md#remove) - Remove feedback
- [`feedbackSubmit`](docs/sdks/feedback/README.md#submit) - Submit feedback
- [`filesCreate`](docs/sdks/files/README.md#create) - Upload a file
- [`filesDelete`](docs/sdks/files/README.md#delete) - Delete a file
- [`filesGet`](docs/sdks/files/README.md#get) - Retrieve a file
- [`filesGetContent`](docs/sdks/files/README.md#getcontent) - Download file content
- [`filesList`](docs/sdks/files/README.md#list) - List all files
- [`filesUpdate`](docs/sdks/files/README.md#update) - Update a file
- [`fileSystemsCreate`](docs/sdks/filesystems/README.md#create) - Create file system
- [`fileSystemsCreateFolder`](docs/sdks/filesystems/README.md#createfolder) - Create folder
- [`fileSystemsDelete`](docs/sdks/filesystems/README.md#delete) - Delete file system
- [`fileSystemsDeleteFile`](docs/sdks/filesystems/README.md#deletefile) - Delete file
- [`fileSystemsList`](docs/sdks/filesystems/README.md#list) - List file systems
- [`fileSystemsListFiles`](docs/sdks/filesystems/README.md#listfiles) - List files
- [`fileSystemsMoveFile`](docs/sdks/filesystems/README.md#movefile) - Move file
- [`fileSystemsRetrieve`](docs/sdks/filesystems/README.md#retrieve) - Retrieve file system
- [`fileSystemsStatFile`](docs/sdks/filesystems/README.md#statfile) - Stat file
- [`fileSystemsUpdate`](docs/sdks/filesystems/README.md#update) - Update file system
- [`guardrailRulesCreate`](docs/sdks/guardrailrules/README.md#create) - Create a guardrail rule
- [`guardrailRulesDelete`](docs/sdks/guardrailrules/README.md#delete) - Delete a guardrail rule
- [`guardrailRulesList`](docs/sdks/guardrailrules/README.md#list) - List guardrail rules
- [`guardrailRulesListUsedGuardrails`](docs/sdks/guardrailrules/README.md#listusedguardrails) - List guardrails used by guardrail rules
- [`guardrailRulesRetrieve`](docs/sdks/guardrailrules/README.md#retrieve) - Retrieve a guardrail rule
- [`guardrailRulesUpdate`](docs/sdks/guardrailrules/README.md#update) - Update a guardrail rule
- [`hubGet`](docs/sdks/hub/README.md#get) - Get a hub item
- [`hubSearch`](docs/sdks/hub/README.md#search) - Search hub items
- [`identitiesCreate`](docs/sdks/identities/README.md#create) - Create an identity
- [`identitiesDelete`](docs/sdks/identities/README.md#delete) - Delete an identity
- [`identitiesList`](docs/sdks/identities/README.md#list) - List identities
- [`identitiesRetrieve`](docs/sdks/identities/README.md#retrieve) - Retrieve an identity
- [`identitiesUpdate`](docs/sdks/identities/README.md#update) - Update an identity
- [`insightsCancelRun`](docs/sdks/insights/README.md#cancelrun) - Cancel an insight run
- [`insightsCreate`](docs/sdks/insights/README.md#create) - Create an insight
- [`insightsDelete`](docs/sdks/insights/README.md#delete) - Delete an insight
- [`insightsDeleteRun`](docs/sdks/insights/README.md#deleterun) - Delete an insight run
- [`insightsGet`](docs/sdks/insights/README.md#get) - Retrieve an insight
- [`insightsGetCluster`](docs/sdks/insights/README.md#getcluster) - Retrieve an insight run cluster
- [`insightsGetRun`](docs/sdks/insights/README.md#getrun) - Retrieve an insight run
- [`insightsGetRunArtifacts`](docs/sdks/insights/README.md#getrunartifacts) - Retrieve insight run artifacts
- [`insightsList`](docs/sdks/insights/README.md#list) - List insights
- [`insightsListClusterConversations`](docs/sdks/insights/README.md#listclusterconversations) - List conversations in a cluster
- [`insightsListClusters`](docs/sdks/insights/README.md#listclusters) - List insight run clusters
- [`insightsListRuns`](docs/sdks/insights/README.md#listruns) - List insight runs
- [`insightsPreviewCandidates`](docs/sdks/insights/README.md#previewcandidates) - Preview insight candidate traces
- [`insightsReEvaluateRun`](docs/sdks/insights/README.md#reevaluaterun) - Re-evaluate an insight run
- [`insightsRunAnalysis`](docs/sdks/insights/README.md#runanalysis) - Start an insight run
- [`insightsUpdate`](docs/sdks/insights/README.md#update) - Update an insight
- [`knowledgeCreate`](docs/sdks/knowledge/README.md#create) - Create a knowledge base
- [`knowledgeCreateChunks`](docs/sdks/knowledge/README.md#createchunks) - Create chunks for a datasource
- [`knowledgeCreateDatasource`](docs/sdks/knowledge/README.md#createdatasource) - Create a new datasource
- [`knowledgeDelete`](docs/sdks/knowledge/README.md#delete) - Delete a knowledge base
- [`knowledgeDeleteChunk`](docs/sdks/knowledge/README.md#deletechunk) - Delete a chunk
- [`knowledgeDeleteChunks`](docs/sdks/knowledge/README.md#deletechunks) - Delete multiple chunks
- [`knowledgeDeleteDatasource`](docs/sdks/knowledge/README.md#deletedatasource) - Delete a datasource
- [`knowledgeGetChunksCount`](docs/sdks/knowledge/README.md#getchunkscount) - Get chunks total count
- [`knowledgeList`](docs/sdks/knowledge/README.md#list) - List all knowledge bases
- [`knowledgeListChunks`](docs/sdks/knowledge/README.md#listchunks) - List all chunks for a datasource
- [`knowledgeListChunksPaginated`](docs/sdks/knowledge/README.md#listchunkspaginated) - List chunks with offset-based pagination
- [`knowledgeListDatasources`](docs/sdks/knowledge/README.md#listdatasources) - List all datasources
- [`knowledgePreviewChunks`](docs/sdks/knowledge/README.md#previewchunks) - Preview datasource chunks
- [`knowledgeRetrieve`](docs/sdks/knowledge/README.md#retrieve) - Retrieve a knowledge base
- [`knowledgeRetrieveChunk`](docs/sdks/knowledge/README.md#retrievechunk) - Retrieve a chunk
- [`knowledgeRetrieveDatasource`](docs/sdks/knowledge/README.md#retrievedatasource) - Retrieve a datasource
- [`knowledgeRetrieveFileUrl`](docs/sdks/knowledge/README.md#retrievefileurl) - Retrieve a file upload URL
- [`knowledgeRetrieveProcessingStatus`](docs/sdks/knowledge/README.md#retrieveprocessingstatus) - Retrieve datasource processing status
- [`knowledgeSearch`](docs/sdks/knowledge/README.md#search) - Search knowledge base
- [`knowledgeToggleChunk`](docs/sdks/knowledge/README.md#togglechunk) - Set a chunk's enabled status
- [`knowledgeUpdate`](docs/sdks/knowledge/README.md#update) - Update a knowledge base
- [`knowledgeUpdateChunk`](docs/sdks/knowledge/README.md#updatechunk) - Update a chunk
- [`knowledgeUpdateDatasource`](docs/sdks/knowledge/README.md#updatedatasource) - Update a datasource
- [`liveCreateSession`](docs/sdks/live/README.md#createsession) - Create a Live WebRTC session
- [`logsAggregate`](docs/sdks/logs/README.md#aggregate) - Aggregate logs
- [`logsContext`](docs/sdks/logs/README.md#context) - Get surrounding log context
- [`logsFindPatterns`](docs/sdks/logs/README.md#findpatterns) - Find log patterns
- [`logsGet`](docs/sdks/logs/README.md#get) - Get a single log
- [`logsListFacets`](docs/sdks/logs/README.md#listfacets) - List log facets
- [`logsListFacetValues`](docs/sdks/logs/README.md#listfacetvalues) - List facet values
- [`logsListFields`](docs/sdks/logs/README.md#listfields) - List log fields
- [`logsListTraceLogs`](docs/sdks/logs/README.md#listtracelogs) - List logs for a trace
- [`logsQuery`](docs/sdks/logs/README.md#query) - Query logs with OQL
- [`logsSearch`](docs/sdks/logs/README.md#search) - Search logs
- [`managementKeysCreate`](docs/sdks/managementkeys/README.md#create) - Create a new management key
- [`managementKeysDelete`](docs/sdks/managementkeys/README.md#delete) - Delete a management key
- [`managementKeysGet`](docs/sdks/managementkeys/README.md#get) - Retrieve a management key
- [`managementKeysList`](docs/sdks/managementkeys/README.md#list) - List management keys
- [`managementKeysListCapabilities`](docs/sdks/managementkeys/README.md#listcapabilities) - List management capability catalog
- [`managementKeysUpdate`](docs/sdks/managementkeys/README.md#update) - Update a management key
- [`mcpGatewayClientsList`](docs/sdks/mcpgatewayclients/README.md#list) - List MCP gateway clients
- [`mcpGatewayClientsRevoke`](docs/sdks/mcpgatewayclients/README.md#revoke) - Revoke an MCP gateway client
- [`mcpGatewayPoliciesCreate`](docs/sdks/mcpgatewaypolicies/README.md#create) - Create an MCP gateway policy
- [`mcpGatewayPoliciesDelete`](docs/sdks/mcpgatewaypolicies/README.md#delete) - Delete an MCP gateway policy
- [`mcpGatewayPoliciesList`](docs/sdks/mcpgatewaypolicies/README.md#list) - List MCP gateway policies
- [`mcpGatewayPoliciesTest`](docs/sdks/mcpgatewaypolicies/README.md#test) - Test MCP gateway policies
- [`mcpGatewayPoliciesUpdate`](docs/sdks/mcpgatewaypolicies/README.md#update) - Update an MCP gateway policy
- [`mcpGatewaysCreate`](docs/sdks/mcpgateways/README.md#create) - Create an MCP gateway
- [`mcpGatewaysDelete`](docs/sdks/mcpgateways/README.md#delete) - Delete an MCP gateway
- [`mcpGatewaysList`](docs/sdks/mcpgateways/README.md#list) - List MCP gateways
- [`mcpGatewaysListTools`](docs/sdks/mcpgateways/README.md#listtools) - List exposed tools for a gateway
- [`mcpGatewaysRetrieve`](docs/sdks/mcpgateways/README.md#retrieve) - Retrieve an MCP gateway
- [`mcpGatewaysUpdate`](docs/sdks/mcpgateways/README.md#update) - Update an MCP gateway
- [`mcpServerConnectionsList`](docs/sdks/mcpserverconnections/README.md#list) - List MCP server connections
- [`mcpServerConnectionsRevoke`](docs/sdks/mcpserverconnections/README.md#revoke) - Revoke an MCP server connection
- [`mcpServersCreate`](docs/sdks/mcpservers/README.md#create) - Create an MCP server
- [`mcpServersDelete`](docs/sdks/mcpservers/README.md#delete) - Delete an MCP server
- [`mcpServersList`](docs/sdks/mcpservers/README.md#list) - List MCP servers
- [`mcpServersRetrieve`](docs/sdks/mcpservers/README.md#retrieve) - Retrieve an MCP server
- [`mcpServersSync`](docs/sdks/mcpservers/README.md#sync) - Sync an MCP server
- [`mcpServersUpdate`](docs/sdks/mcpservers/README.md#update) - Update an MCP server
- [`memoryStoresCreate`](docs/sdks/memorystores/README.md#create) - Create memory store
- [`memoryStoresCreateDocument`](docs/sdks/memorystores/README.md#createdocument) - Create a new memory document
- [`memoryStoresCreateMemory`](docs/sdks/memorystores/README.md#creatememory) - Create a new memory
- [`memoryStoresDelete`](docs/sdks/memorystores/README.md#delete) - Delete memory store
- [`memoryStoresDeleteDocument`](docs/sdks/memorystores/README.md#deletedocument) - Delete a specific memory document
- [`memoryStoresDeleteMemory`](docs/sdks/memorystores/README.md#deletememory) - Delete a specific memory
- [`memoryStoresList`](docs/sdks/memorystores/README.md#list) - List memory stores
- [`memoryStoresListDocuments`](docs/sdks/memorystores/README.md#listdocuments) - List all documents for a memory
- [`memoryStoresListMemories`](docs/sdks/memorystores/README.md#listmemories) - List all memories
- [`memoryStoresRetrieve`](docs/sdks/memorystores/README.md#retrieve) - Retrieve memory store
- [`memoryStoresRetrieveDocument`](docs/sdks/memorystores/README.md#retrievedocument) - Retrieve a specific memory document
- [`memoryStoresRetrieveMemory`](docs/sdks/memorystores/README.md#retrievememory) - Retrieve a specific memory
- [`memoryStoresUpdate`](docs/sdks/memorystores/README.md#update) - Update memory store
- [`memoryStoresUpdateDocument`](docs/sdks/memorystores/README.md#updatedocument) - Update a specific memory document
- [`memoryStoresUpdateMemory`](docs/sdks/memorystores/README.md#updatememory) - Update a specific memory
- [`modelCatalogGet`](docs/sdks/modelcatalog/README.md#get) - Retrieve a model catalog entry
- [`modelCatalogList`](docs/sdks/modelcatalog/README.md#list) - List the model catalog
- [`modelCatalogListOfferings`](docs/sdks/modelcatalog/README.md#listofferings) - List model catalog offerings
- [`modelFusionsCreate`](docs/sdks/modelfusions/README.md#create) - Create a Model Fusion
- [`modelFusionsDelete`](docs/sdks/modelfusions/README.md#delete) - Delete a Model Fusion
- [`modelFusionsGet`](docs/sdks/modelfusions/README.md#get) - Retrieve a Model Fusion
- [`modelFusionsList`](docs/sdks/modelfusions/README.md#list) - List Model Fusions
- [`modelFusionsSetEnabled`](docs/sdks/modelfusions/README.md#setenabled) - Enable or disable a Model Fusion
- [`modelFusionsUpdate`](docs/sdks/modelfusions/README.md#update) - Replace a Model Fusion configuration
- [`modelsAzureFoundryDeployments`](docs/sdks/models/README.md#azurefoundrydeployments) - List Azure Foundry deployments under a resource
- [`modelsCreate`](docs/sdks/models/README.md#create) - Create custom model
- [`modelsCreateAwsBedrock`](docs/sdks/models/README.md#createawsbedrock) - Create AWS Bedrock custom model
- [`modelsCreateOpenaiLike`](docs/sdks/models/README.md#createopenailike) - Create OpenAI-compatible custom model
- [`modelsCreateVertex`](docs/sdks/models/README.md#createvertex) - Create Vertex AI custom model
- [`modelsDelete`](docs/sdks/models/README.md#delete) - Delete custom model
- [`modelsDisable`](docs/sdks/models/README.md#disable) - Disable model for workspace
- [`modelsEnable`](docs/sdks/models/README.md#enable) - Enable model for workspace
- [`modelsImportLitellm`](docs/sdks/models/README.md#importlitellm) - Import models from LiteLLM
- [`modelsList`](docs/sdks/models/README.md#list) - List models
- [`modelsListLitellm`](docs/sdks/models/README.md#listlitellm) - List models from configured LiteLLM instance
- [`modelsRetrieve`](docs/sdks/models/README.md#retrieve) - Retrieve model
- [`modelsUpdate`](docs/sdks/models/README.md#update) - Update custom model
- [`modelsUpdateAwsBedrock`](docs/sdks/models/README.md#updateawsbedrock) - Update AWS Bedrock custom model
- [`modelsUpdateOpenaiLike`](docs/sdks/models/README.md#updateopenailike) - Update OpenAI-compatible custom model
- [`modelsValidate`](docs/sdks/models/README.md#validate) - Validate model endpoint
- [`modelsValidateAwsBedrock`](docs/sdks/models/README.md#validateawsbedrock) - Validate AWS Bedrock inference profile
- [`monitorsCreate`](docs/sdks/monitors/README.md#create) - Create a monitor
- [`monitorsDelete`](docs/sdks/monitors/README.md#delete) - Delete a monitor
- [`monitorsGet`](docs/sdks/monitors/README.md#get) - Retrieve a monitor
- [`monitorsList`](docs/sdks/monitors/README.md#list) - List monitors
- [`monitorsListPresets`](docs/sdks/monitors/README.md#listpresets) - List monitor presets
- [`monitorsUpdate`](docs/sdks/monitors/README.md#update) - Update a monitor
- [`notifiersCreate`](docs/sdks/notifiers/README.md#create) - Create a notifier
- [`notifiersDelete`](docs/sdks/notifiers/README.md#delete) - Delete a notifier
- [`notifiersGet`](docs/sdks/notifiers/README.md#get) - Retrieve a notifier
- [`notifiersList`](docs/sdks/notifiers/README.md#list) - List notifiers
- [`notifiersUpdate`](docs/sdks/notifiers/README.md#update) - Update a notifier
- [`piiCapabilities`](docs/sdks/pii/README.md#capabilities) - Get PII capabilities
- [`piiDetect`](docs/sdks/pii/README.md#detect) - Detect PII
- [`piiRedact`](docs/sdks/pii/README.md#redact) - Redact PII
- [`piiRestore`](docs/sdks/pii/README.md#restore) - Restore redacted text
- [`projectsCreate`](docs/sdks/projects/README.md#create) - Create a new project
- [`projectsDelete`](docs/sdks/projects/README.md#delete) - Delete a project
- [`projectsGet`](docs/sdks/projects/README.md#get) - Retrieve a project
- [`projectsList`](docs/sdks/projects/README.md#list) - List all projects
- [`projectsUpdate`](docs/sdks/projects/README.md#update) - Update a project
- [`promptsCreate`](docs/sdks/prompts/README.md#create) - Create a prompt
- [`promptsDelete`](docs/sdks/prompts/README.md#delete) - Delete a prompt
- [`promptsGetVersion`](docs/sdks/prompts/README.md#getversion) - Retrieve a prompt version
- [`promptsList`](docs/sdks/prompts/README.md#list) - List all prompts
- [`promptsListVersions`](docs/sdks/prompts/README.md#listversions) - List all prompt versions
- [`promptsRetrieve`](docs/sdks/prompts/README.md#retrieve) - Retrieve a prompt
- [`promptsUpdate`](docs/sdks/prompts/README.md#update) - Update a prompt
- [`realtimeModelsList`](docs/sdks/orqmodels/README.md#list) - List realtime models
- [`realtimeModelsRetrieve`](docs/sdks/orqmodels/README.md#retrieve) - Retrieve a realtime model
- [`reportingQuery`](docs/sdks/reporting/README.md#query) - Query reporting metrics
- [`responsesCompact`](docs/sdks/responses/README.md#compact) - Compact response
- [`responsesCreate`](docs/sdks/responses/README.md#create) - Create response
- [`responsesDelete`](docs/sdks/responses/README.md#delete) - Delete response
- [`responsesGet`](docs/sdks/responses/README.md#get) - Retrieve response
- [`responsesListInputItems`](docs/sdks/responses/README.md#listinputitems) - List response input items
- [`routerAudioSpeechCreate`](docs/sdks/speech/README.md#create) - Create speech
- [`routerAudioTranscriptionsCreate`](docs/sdks/transcriptions/README.md#create) - Create transcription
- [`routerAudioTranslationsCreate`](docs/sdks/translations/README.md#create) - Create translation
- [`routerChatCompletionsCreate`](docs/sdks/orqcompletions/README.md#create) - Create chat completion
- [`routerCompletionsCreate`](docs/sdks/completions/README.md#create) - Create completion
- [`routerDecisionsCreate`](docs/sdks/decisions/README.md#create) - Decisions
- [`routerEmbeddingsCreate`](docs/sdks/embeddings/README.md#create) - Create embeddings
- [`routerImagesEditsCreate`](docs/sdks/edits/README.md#create) - Create image edit
- [`routerImagesGenerationsCreate`](docs/sdks/generations/README.md#create) - Create image
- [`routerImagesVariationsCreate`](docs/sdks/variations/README.md#create) - Create image variation
- [`routerModerationsCreate`](docs/sdks/moderations/README.md#create) - Create moderation
- [`routerOcr`](docs/sdks/router/README.md#ocr) - **Legacy.** Use `POST /v3/router/ocr` instead. Extracts text content while maintaining document structure and hierarchy.
- [`routerRerankCreate`](docs/sdks/rerank/README.md#create) - Create rerank
- [`routingRulesCreate`](docs/sdks/routingrules/README.md#create) - Create a routing rule
- [`routingRulesDelete`](docs/sdks/routingrules/README.md#delete) - Delete a routing rule
- [`routingRulesList`](docs/sdks/routingrules/README.md#list) - List routing rules
- [`routingRulesListUsedModels`](docs/sdks/routingrules/README.md#listusedmodels) - List models used by routing rules
- [`routingRulesRetrieve`](docs/sdks/routingrules/README.md#retrieve) - Retrieve a routing rule
- [`routingRulesUpdate`](docs/sdks/routingrules/README.md#update) - Update a routing rule
- [`sandboxesCancelCommand`](docs/sdks/sandboxes/README.md#cancelcommand) - Cancel a command
- [`sandboxesCreate`](docs/sdks/sandboxes/README.md#create) - Create sandbox
- [`sandboxesCreateDirectory`](docs/sdks/sandboxes/README.md#createdirectory) - Create a directory
- [`sandboxesDelete`](docs/sdks/sandboxes/README.md#delete) - Delete sandbox
- [`sandboxesDeleteFile`](docs/sdks/sandboxes/README.md#deletefile) - Delete a file or empty directory
- [`sandboxesGet`](docs/sdks/sandboxes/README.md#get) - Get sandbox
- [`sandboxesGetCommand`](docs/sdks/sandboxes/README.md#getcommand) - Get command status and output
- [`sandboxesGetFileInfo`](docs/sdks/sandboxes/README.md#getfileinfo) - Get file details
- [`sandboxesGetLimits`](docs/sdks/sandboxes/README.md#getlimits) - Get sandbox limits
- [`sandboxesGetUsage`](docs/sdks/sandboxes/README.md#getusage) - Get sandbox usage
- [`sandboxesList`](docs/sdks/sandboxes/README.md#list) - List sandboxes
- [`sandboxesListCommands`](docs/sdks/sandboxes/README.md#listcommands) - List command history
- [`sandboxesListFiles`](docs/sdks/sandboxes/README.md#listfiles) - List a directory
- [`sandboxesListImages`](docs/sdks/sandboxes/README.md#listimages) - List sandbox images
- [`sandboxesReadFile`](docs/sdks/sandboxes/README.md#readfile) - Read a file
- [`sandboxesResume`](docs/sdks/sandboxes/README.md#resume) - Resume sandbox
- [`sandboxesRunCommand`](docs/sdks/sandboxes/README.md#runcommand) - Run a command
- [`sandboxesStop`](docs/sdks/sandboxes/README.md#stop) - Stop sandbox
- [`sandboxesUpdate`](docs/sdks/sandboxes/README.md#update) - Update sandbox
- [`sandboxesWriteCommandInput`](docs/sdks/sandboxes/README.md#writecommandinput) - Write command input
- [`sandboxesWriteFileJson`](docs/sdks/sandboxes/README.md#writefilejson) - Write a file
- [`sandboxesWriteFileRaw`](docs/sdks/sandboxes/README.md#writefileraw) - Write a file
- [`sessionsCreate`](docs/sdks/sessions/README.md#create) - Create trace thread
- [`sessionsDelete`](docs/sdks/sessions/README.md#delete) - Delete trace thread
- [`sessionsGet`](docs/sdks/sessions/README.md#get) - Get trace thread
- [`sessionsGetCount`](docs/sdks/sessions/README.md#getcount) - Get thread count
- [`sessionsList`](docs/sdks/sessions/README.md#list) - List trace threads
- [`sessionsListTags`](docs/sdks/sessions/README.md#listtags) - List thread tags
- [`sessionsUpdate`](docs/sdks/sessions/README.md#update) - Update trace thread
- [`skillsCreate`](docs/sdks/skills/README.md#create) - Create a new skill
- [`skillsDelete`](docs/sdks/skills/README.md#delete) - Delete a skill
- [`skillsDeleteFile`](docs/sdks/skills/README.md#deletefile) - Delete a skill file
- [`skillsExportBundle`](docs/sdks/skills/README.md#exportbundle) - Export a skill bundle
- [`skillsGet`](docs/sdks/skills/README.md#get) - Retrieve a skill
- [`skillsGetFileContent`](docs/sdks/skills/README.md#getfilecontent) - Get a presigned URL for a skill file
- [`skillsImportBundle`](docs/sdks/skills/README.md#importbundle) - Import a skill bundle
- [`skillsImportFromRepository`](docs/sdks/skills/README.md#importfromrepository) - Import a skill from a repository
- [`skillsList`](docs/sdks/skills/README.md#list) - List all skills
- [`skillsListVersions`](docs/sdks/skills/README.md#listversions) - List skill versions
- [`skillsPutFile`](docs/sdks/skills/README.md#putfile) - Add or replace a skill file
- [`skillsRenameFile`](docs/sdks/skills/README.md#renamefile) - Rename a skill file
- [`skillsReplaceBundle`](docs/sdks/skills/README.md#replacebundle) - Replace a skill bundle
- [`skillsRestoreVersion`](docs/sdks/skills/README.md#restoreversion) - Restore a skill version
- [`skillsSaveFiles`](docs/sdks/skills/README.md#savefiles) - Save skill files atomically
- [`skillsUpdate`](docs/sdks/skills/README.md#update) - Update a skill
- [`smartRoutersCreate`](docs/sdks/smartrouters/README.md#create) - Create a Smart Router
- [`smartRoutersDelete`](docs/sdks/smartrouters/README.md#delete) - Delete a Smart Router
- [`smartRoutersGet`](docs/sdks/smartrouters/README.md#get) - Retrieve a Smart Router
- [`smartRoutersList`](docs/sdks/smartrouters/README.md#list) - List Smart Routers
- [`smartRoutersUpdate`](docs/sdks/smartrouters/README.md#update) - Update a Smart Router
- [`telemetryDestinationsCreate`](docs/sdks/telemetrydestinations/README.md#create) - Create an OpenTelemetry destination
- [`telemetryDestinationsDelete`](docs/sdks/telemetrydestinations/README.md#delete) - Delete an OpenTelemetry destination
- [`telemetryDestinationsGet`](docs/sdks/telemetrydestinations/README.md#get) - Retrieve an OpenTelemetry destination
- [`telemetryDestinationsList`](docs/sdks/telemetrydestinations/README.md#list) - List OpenTelemetry destinations
- [`telemetryDestinationsUpdate`](docs/sdks/telemetrydestinations/README.md#update) - Update an OpenTelemetry destination
- [`telemetryListCapabilities`](docs/sdks/telemetry/README.md#listcapabilities) - List telemetry capabilities
- [`telemetryListFacetValues`](docs/sdks/telemetry/README.md#listfacetvalues) - List telemetry facet values
- [`telemetryQuery`](docs/sdks/telemetry/README.md#query) - Query telemetry
- [`toolsCreate`](docs/sdks/tools/README.md#create) - Create tool
- [`toolsDelete`](docs/sdks/tools/README.md#delete) - Delete tool
- [`toolsGetVersion`](docs/sdks/tools/README.md#getversion) - Get tool version
- [`toolsList`](docs/sdks/tools/README.md#list) - List tools
- [`toolsListVersions`](docs/sdks/tools/README.md#listversions) - List tool versions
- [`toolsRetrieve`](docs/sdks/tools/README.md#retrieve) - Retrieve tool
- [`toolsUpdate`](docs/sdks/tools/README.md#update) - Update tool
- [`tracesAggregate`](docs/sdks/traces/README.md#aggregate) - Aggregate traces
- [`tracesEvaluateSpan`](docs/sdks/traces/README.md#evaluatespan) - Evaluate a trace span
- [`tracesGet`](docs/sdks/traces/README.md#get) - Get trace
- [`tracesGetConversation`](docs/sdks/traces/README.md#getconversation) - Get trace conversation
- [`tracesGetSpan`](docs/sdks/traces/README.md#getspan) - Get trace span
- [`tracesListFacets`](docs/sdks/traces/README.md#listfacets) - List trace facets
- [`tracesListFacetValues`](docs/sdks/traces/README.md#listfacetvalues) - List trace facet values
- [`tracesListFields`](docs/sdks/traces/README.md#listfields) - List trace fields
- [`tracesListFilters`](docs/sdks/traces/README.md#listfilters) - List trace filters
- [`tracesListSpans`](docs/sdks/traces/README.md#listspans) - List trace spans
- [`tracesQuery`](docs/sdks/traces/README.md#query) - Query traces with OQL
- [`tracesSearch`](docs/sdks/traces/README.md#search) - Search traces
- [`usersCreate`](docs/sdks/users/README.md#create) - Create or add workspace users
- [`usersDelete`](docs/sdks/users/README.md#delete) - Delete a workspace user
- [`usersGet`](docs/sdks/users/README.md#get) - Retrieve a workspace user
- [`usersList`](docs/sdks/users/README.md#list) - List workspace users
- [`usersUpdate`](docs/sdks/users/README.md#update) - Update a workspace user
- [`viewsCreate`](docs/sdks/views/README.md#create) - Create a saved view
- [`viewsDelete`](docs/sdks/views/README.md#delete) - Delete a saved view
- [`viewsGet`](docs/sdks/views/README.md#get) - Retrieve a saved view
- [`viewsList`](docs/sdks/views/README.md#list) - List visible saved views
- [`viewsUpdate`](docs/sdks/views/README.md#update) - Update a saved view
- [`virtualModelsCreate`](docs/sdks/virtualmodels/README.md#create) - Create a virtual model
- [`virtualModelsDelete`](docs/sdks/virtualmodels/README.md#delete) - Delete a virtual model
- [`virtualModelsGet`](docs/sdks/virtualmodels/README.md#get) - Get a virtual model
- [`virtualModelsList`](docs/sdks/virtualmodels/README.md#list) - List virtual models
- [`virtualModelsUpdate`](docs/sdks/virtualmodels/README.md#update) - Update a virtual model
- [`webhooksCount`](docs/sdks/webhooks/README.md#count) - Count webhooks
- [`webhooksCreate`](docs/sdks/webhooks/README.md#create) - Create a webhook
- [`webhooksDelete`](docs/sdks/webhooks/README.md#delete) - Delete a webhook
- [`webhooksGenerateSecret`](docs/sdks/webhooks/README.md#generatesecret) - Generate a webhook secret
- [`webhooksGet`](docs/sdks/webhooks/README.md#get) - Retrieve a webhook
- [`webhooksList`](docs/sdks/webhooks/README.md#list) - List webhooks
- [`webhooksUpdate`](docs/sdks/webhooks/README.md#update) - Update a webhook
- [`websearchSearch`](docs/sdks/websearch/README.md#search) - Search the web with a selected provider
- [`workspaceSecurityAddIPRange`](docs/sdks/workspacesecurity/README.md#addiprange) - Add an IP range
- [`workspaceSecurityCreateDomain`](docs/sdks/workspacesecurity/README.md#createdomain) - Add a domain
- [`workspaceSecurityDeleteDomain`](docs/sdks/workspacesecurity/README.md#deletedomain) - Delete a domain
- [`workspaceSecurityDeleteIPRange`](docs/sdks/workspacesecurity/README.md#deleteiprange) - Delete an IP range
- [`workspaceSecurityGetIPAllowlist`](docs/sdks/workspacesecurity/README.md#getipallowlist) - Retrieve the IP allowlist
- [`workspaceSecurityListDomains`](docs/sdks/workspacesecurity/README.md#listdomains) - List verified domains
- [`workspaceSecurityUpdateIPAllowlist`](docs/sdks/workspacesecurity/README.md#updateipallowlist) - Enable or disable the IP allowlist
- [`workspaceSecurityVerifyDomain`](docs/sdks/workspacesecurity/README.md#verifydomain) - Verify a domain
- [`workspaceSettingsGet`](docs/sdks/workspacesettings/README.md#get) - Retrieve workspace settings
- [`workspaceSettingsUpdate`](docs/sdks/workspacesettings/README.md#update) - Update workspace settings
- [`workspacesGet`](docs/sdks/workspaces/README.md#get) - Retrieve a workspace
- [`workspacesList`](docs/sdks/workspaces/README.md#list) - List workspaces
- [`workspacesUpdate`](docs/sdks/workspaces/README.md#update) - Update a workspace
- ~~[`agentsInvoke`](docs/sdks/agents/README.md#invoke)~~ - Execute an agent task :warning: **Deprecated**
- ~~[`agentsResponsesCreate`](docs/sdks/orqresponses/README.md#create)~~ - Create response :warning: **Deprecated**
- ~~[`agentsResponsesGet`](docs/sdks/orqresponses/README.md#get)~~ - Get response :warning: **Deprecated**
- ~~[`agentsRun`](docs/sdks/agents/README.md#run)~~ - Run an agent with configuration :warning: **Deprecated**
- ~~[`agentsStream`](docs/sdks/agents/README.md#stream)~~ - Stream agent execution in real-time :warning: **Deprecated**
- ~~[`agentsStreamRun`](docs/sdks/agents/README.md#streamrun)~~ - Run agent with streaming response :warning: **Deprecated**
- ~~[`feedbackCreate`](docs/sdks/feedback/README.md#create)~~ - Submit feedback :warning: **Deprecated**
- ~~[`routerClassifyCreate`](docs/sdks/classify/README.md#create)~~ - Classify :warning: **Deprecated**
- ~~[`schedulesCreate`](docs/sdks/schedules/README.md#create)~~ - Create schedule :warning: **Deprecated**
- ~~[`schedulesDelete`](docs/sdks/schedules/README.md#delete)~~ - Delete schedule :warning: **Deprecated**
- ~~[`schedulesList`](docs/sdks/schedules/README.md#list)~~ - List schedules :warning: **Deprecated**
- ~~[`schedulesRetrieve`](docs/sdks/schedules/README.md#retrieve)~~ - Retrieve schedule :warning: **Deprecated**
- ~~[`schedulesTrigger`](docs/sdks/schedules/README.md#trigger)~~ - Trigger schedule execution :warning: **Deprecated**
- ~~[`schedulesUpdate`](docs/sdks/schedules/README.md#update)~~ - Update schedule :warning: **Deprecated**
- ~~[`webhooksQuery`](docs/sdks/webhooks/README.md#query)~~ - Query webhooks :warning: **Deprecated**

</details>
<!-- End Standalone functions [standalone-funcs] -->

<!-- Start Server-sent event streaming [eventstream] -->
## Server-sent event streaming

[Server-sent events][mdn-sse] are used to stream content from certain
operations. These operations will expose the stream as an async iterable that
can be consumed using a [`for await...of`][mdn-for-await-of] loop. The loop will
terminate when the server no longer has any events to send and closes the
underlying connection.

```typescript
import { Orq } from "@orq-ai/node";

const orq = new Orq({
  apiKey: process.env["ORQ_API_KEY"] ?? "",
});

async function run() {
  const result = await orq.deployments.stream({
    key: "<key>",
    identity: {
      id: "contact_01ARZ3NDEKTSV4RRFFQ69G5FAV",
      displayName: "Jane Doe",
      email: "jane.doe@example.com",
      metadata: [
        {
          "department": "Engineering",
          "role": "Senior Developer",
        },
      ],
      logoUrl: "https://example.com/avatars/jane-doe.jpg",
      tags: [
        "hr",
        "engineering",
      ],
    },
    documents: [
      {
        text:
          "The refund policy allows customers to return items within 30 days of purchase for a full refund.",
        metadata: {
          fileName: "refund_policy.pdf",
          fileType: "application/pdf",
          pageNumber: 1,
        },
      },
      {
        text: "Premium members receive free shipping on all orders over $50.",
        metadata: {
          fileName: "membership_benefits.md",
          fileType: "text/markdown",
        },
      },
    ],
  });

  for await (const event of result) {
    console.log(event);
  }
}

run();

```

[mdn-sse]: https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events
[mdn-for-await-of]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for-await...of
<!-- End Server-sent event streaming [eventstream] -->

<!-- Start File uploads [file-upload] -->
## File uploads

Certain SDK methods accept files as part of a multi-part request. It is possible and typically recommended to upload files as a stream rather than reading the entire contents into memory. This avoids excessive memory consumption and potentially crashing with out-of-memory errors when working with very large files. The following example demonstrates how to attach a file stream to a request.

> [!TIP]
>
> Depending on your JavaScript runtime, there are convenient utilities that return a handle to a file without reading the entire contents into memory:
>
> - **Node.js v20+:** Since v20, Node.js comes with a native `openAsBlob` function in [`node:fs`](https://nodejs.org/docs/latest-v20.x/api/fs.html#fsopenasblobpath-options).
> - **Bun:** The native [`Bun.file`](https://bun.sh/docs/api/file-io#reading-files-bun-file) function produces a file handle that can be used for streaming file uploads.
> - **Browsers:** All supported browsers return an instance to a [`File`](https://developer.mozilla.org/en-US/docs/Web/API/File) when reading the value from an `<input type="file">` element.
> - **Node.js v18:** A file stream can be created using the `fileFrom` helper from [`fetch-blob/from.js`](https://www.npmjs.com/package/fetch-blob).

```typescript
import { Orq } from "@orq-ai/node";

const orq = new Orq({
  apiKey: process.env["ORQ_API_KEY"] ?? "",
});

async function run() {
  const result = await orq.router.audio.transcriptions.create({
    model: "Malibu",
    temperature: 0.5,
    timestampGranularities: [
      "word",
      "segment",
    ],
    retry: {
      count: 3,
      onCodes: [
        429,
        500,
        502,
        503,
        504,
      ],
    },
    loadBalancer: {
      type: "weight_based",
      models: [
        {
          model: "openai/gpt-4o",
          weight: 0.7,
        },
      ],
    },
    timeout: {
      callTimeout: 30000,
    },
    orq: {
      fallbacks: [
        {
          model: "openai/gpt-4o-mini",
        },
      ],
      retry: {
        count: 3,
        onCodes: [
          429,
          500,
          502,
          503,
          504,
        ],
      },
      identity: {
        id: "contact_01ARZ3NDEKTSV4RRFFQ69G5FAV",
        displayName: "Jane Doe",
        email: "jane.doe@example.com",
        metadata: [
          {
            "department": "Engineering",
            "role": "Senior Developer",
          },
        ],
        logoUrl: "https://example.com/avatars/jane-doe.jpg",
        tags: [
          "hr",
          "engineering",
        ],
      },
      loadBalancer: {
        type: "weight_based",
        models: [
          {
            model: "openai/gpt-4o",
            weight: 0.7,
          },
          {
            model: "anthropic/claude-3-5-sonnet",
            weight: 0.3,
          },
        ],
      },
      timeout: {
        callTimeout: 30000,
      },
    },
  });

  console.log(result);
}

run();

```
<!-- End File uploads [file-upload] -->

<!-- Start Retries [retries] -->
## Retries

Some of the endpoints in this SDK support retries.  If you use the SDK without any configuration, it will fall back to the default retry strategy provided by the API.  However, the default retry strategy can be overridden on a per-operation basis, or across the entire SDK.

To change the default retry strategy for a single API call, simply provide a retryConfig object to the call:
```typescript
import { Orq } from "@orq-ai/node";

const orq = new Orq({
  apiKey: process.env["ORQ_API_KEY"] ?? "",
});

async function run() {
  const result = await orq.deployments.invoke({
    key: "<key>",
    identity: {
      id: "contact_01ARZ3NDEKTSV4RRFFQ69G5FAV",
      displayName: "Jane Doe",
      email: "jane.doe@example.com",
      metadata: [
        {
          "department": "Engineering",
          "role": "Senior Developer",
        },
      ],
      logoUrl: "https://example.com/avatars/jane-doe.jpg",
      tags: [
        "hr",
        "engineering",
      ],
    },
    documents: [
      {
        text:
          "The refund policy allows customers to return items within 30 days of purchase for a full refund.",
        metadata: {
          fileName: "refund_policy.pdf",
          fileType: "application/pdf",
          pageNumber: 1,
        },
      },
      {
        text: "Premium members receive free shipping on all orders over $50.",
        metadata: {
          fileName: "membership_benefits.md",
          fileType: "text/markdown",
        },
      },
    ],
  }, {
    retries: {
      strategy: "backoff",
      backoff: {
        initialInterval: 1,
        maxInterval: 50,
        exponent: 1.1,
        maxElapsedTime: 100,
      },
      retryConnectionErrors: false,
    },
  });

  console.log(result);
}

run();

```

If you'd like to override the default retry strategy for all operations that support retries, you can provide a retryConfig at SDK initialization:
```typescript
import { Orq } from "@orq-ai/node";

const orq = new Orq({
  retryConfig: {
    strategy: "backoff",
    backoff: {
      initialInterval: 1,
      maxInterval: 50,
      exponent: 1.1,
      maxElapsedTime: 100,
    },
    retryConnectionErrors: false,
  },
  apiKey: process.env["ORQ_API_KEY"] ?? "",
});

async function run() {
  const result = await orq.deployments.invoke({
    key: "<key>",
    identity: {
      id: "contact_01ARZ3NDEKTSV4RRFFQ69G5FAV",
      displayName: "Jane Doe",
      email: "jane.doe@example.com",
      metadata: [
        {
          "department": "Engineering",
          "role": "Senior Developer",
        },
      ],
      logoUrl: "https://example.com/avatars/jane-doe.jpg",
      tags: [
        "hr",
        "engineering",
      ],
    },
    documents: [
      {
        text:
          "The refund policy allows customers to return items within 30 days of purchase for a full refund.",
        metadata: {
          fileName: "refund_policy.pdf",
          fileType: "application/pdf",
          pageNumber: 1,
        },
      },
      {
        text: "Premium members receive free shipping on all orders over $50.",
        metadata: {
          fileName: "membership_benefits.md",
          fileType: "text/markdown",
        },
      },
    ],
  });

  console.log(result);
}

run();

```
<!-- End Retries [retries] -->

<!-- Start Error Handling [errors] -->
## Error Handling

[`OrqError`](./src/models/errors/orqerror.ts) is the base class for all HTTP error responses. It has the following properties:

| Property            | Type       | Description                                                                             |
| ------------------- | ---------- | --------------------------------------------------------------------------------------- |
| `error.message`     | `string`   | Error message                                                                           |
| `error.statusCode`  | `number`   | HTTP response status code eg `404`                                                      |
| `error.headers`     | `Headers`  | HTTP response headers                                                                   |
| `error.body`        | `string`   | HTTP body. Can be empty string if no body is returned.                                  |
| `error.rawResponse` | `Response` | Raw HTTP response                                                                       |
| `error.data$`       |            | Optional. Some errors may contain structured data. [See Error Classes](#error-classes). |

### Example
```typescript
import { Orq } from "@orq-ai/node";
import * as errors from "@orq-ai/node/models/errors";

const orq = new Orq({
  apiKey: process.env["ORQ_API_KEY"] ?? "",
});

async function run() {
  try {
    const result = await orq.deployments.invoke({
      key: "<key>",
      identity: {
        id: "contact_01ARZ3NDEKTSV4RRFFQ69G5FAV",
        displayName: "Jane Doe",
        email: "jane.doe@example.com",
        metadata: [
          {
            "department": "Engineering",
            "role": "Senior Developer",
          },
        ],
        logoUrl: "https://example.com/avatars/jane-doe.jpg",
        tags: [
          "hr",
          "engineering",
        ],
      },
      documents: [
        {
          text:
            "The refund policy allows customers to return items within 30 days of purchase for a full refund.",
          metadata: {
            fileName: "refund_policy.pdf",
            fileType: "application/pdf",
            pageNumber: 1,
          },
        },
        {
          text: "Premium members receive free shipping on all orders over $50.",
          metadata: {
            fileName: "membership_benefits.md",
            fileType: "text/markdown",
          },
        },
      ],
    });

    console.log(result);
  } catch (error) {
    // The base class for HTTP error responses
    if (error instanceof errors.OrqError) {
      console.log(error.message);
      console.log(error.statusCode);
      console.log(error.body);
      console.log(error.headers);

      // Depending on the method different errors may be thrown
      if (error instanceof errors.ErrorResponse) {
        console.log(error.data$.message); // string
        console.log(error.data$.code); // number
        console.log(error.data$.details); // any[]
      }
    }
  }
}

run();

```

### Error Classes
**Primary error:**
* [`OrqError`](./src/models/errors/orqerror.ts): The base class for HTTP error responses.

<details><summary>Less common errors (138)</summary>

<br />

**Network errors:**
* [`ConnectionError`](./src/models/errors/httpclienterrors.ts): HTTP client was unable to make a request to a server.
* [`RequestTimeoutError`](./src/models/errors/httpclienterrors.ts): HTTP request timed out due to an AbortSignal signal.
* [`RequestAbortedError`](./src/models/errors/httpclienterrors.ts): HTTP request was aborted by the client.
* [`InvalidRequestError`](./src/models/errors/httpclienterrors.ts): Any input used to create a request is invalid.
* [`UnexpectedClientError`](./src/models/errors/httpclienterrors.ts): Unrecognised or unexpected error.


**Inherit from [`OrqError`](./src/models/errors/orqerror.ts)**:
* [`ErrorResponse`](./src/models/errors/errorresponse.ts): Applicable to 347 of 462 methods.*
* [`APIErrorResponse`](./src/models/errors/apierrorresponse.ts): Applicable to 10 of 462 methods.*
* [`HonoApiError`](./src/models/errors/honoapierror.ts): Applicable to 5 of 462 methods.*
* [`PostV2FeedbackResponseBody`](./src/models/errors/postv2feedbackresponsebody.ts): Bad Request. Status code `400`. Applicable to 1 of 462 methods.*
* [`CompactResponseResponseBody`](./src/models/errors/compactresponseresponsebody.ts): Model is required or request is invalid. Status code `400`. Applicable to 1 of 462 methods.*
* [`CreateRouterResponseResponseBody`](./src/models/errors/createrouterresponseresponsebody.ts): The request is invalid or previous_response_id does not identify a stored response. See https://docs.orq.ai/reference/errors for the error codes. Status code `400`. Applicable to 1 of 462 methods.*
* [`RetrieveResponseResponseBody`](./src/models/errors/retrieveresponseresponsebody.ts): Invalid include value. Status code `400`. Applicable to 1 of 462 methods.*
* [`ListResponseInputItemsResponseBody`](./src/models/errors/listresponseinputitemsresponsebody.ts): Invalid limit, order, after or include value. Status code `400`. Applicable to 1 of 462 methods.*
* [`CreateAgentScheduleResponseBody`](./src/models/errors/createagentscheduleresponsebody.ts): Invalid schedule type, expression, or sub-hour cadence. Status code `400`. Applicable to 1 of 462 methods.*
* [`UpdateAgentScheduleResponseBody`](./src/models/errors/updateagentscheduleresponsebody.ts): Invalid type, expression, or sub-hour cadence. Status code `400`. Applicable to 1 of 462 methods.*
* [`TriggerAgentScheduleResponseBody`](./src/models/errors/triggeragentscheduleresponsebody.ts): Schedule is inactive. Status code `400`. Applicable to 1 of 462 methods.*
* [`CreateAnthropicMessageResponseBody`](./src/models/errors/createanthropicmessageresponsebody.ts): The request is malformed or uses a field the model rejects. Status code `400`. Applicable to 1 of 462 methods.*
* [`CountAnthropicMessageTokensResponseBody`](./src/models/errors/countanthropicmessagetokensresponsebody.ts): The request is malformed or uses a field the model rejects. Status code `400`. Applicable to 1 of 462 methods.*
* [`ListAnthropicModelsResponseBody`](./src/models/errors/listanthropicmodelsresponsebody.ts): The request is malformed or uses a field the model rejects. Status code `400`. Applicable to 1 of 462 methods.*
* [`RetrieveAnthropicModelResponseBody`](./src/models/errors/retrieveanthropicmodelresponsebody.ts): The request is malformed or uses a field the model rejects. Status code `400`. Applicable to 1 of 462 methods.*
* [`ListBatchesResponseBody`](./src/models/errors/listbatchesresponsebody.ts): Invalid limit, conflicting cursors, or an unknown status or endpoint filter. Status code `400`. Applicable to 1 of 462 methods.*
* [`CreateBatchResponseBody`](./src/models/errors/createbatchresponsebody.ts): Invalid body, unsupported endpoint, completion window other than 24h, or an input file that is missing the batch purpose. Status code `400`. Applicable to 1 of 462 methods.*
* [`RetrieveBatchResponseBody`](./src/models/errors/retrievebatchresponsebody.ts): The batch id is missing from the path. Status code `400`. Applicable to 1 of 462 methods.*
* [`CancelBatchResponseBody`](./src/models/errors/cancelbatchresponsebody.ts): The batch id is missing from the path. Status code `400`. Applicable to 1 of 462 methods.*
* [`DownloadBatchResultsResponseBody`](./src/models/errors/downloadbatchresultsresponsebody.ts): The batch id is missing, or `file` is neither output nor errors. Status code `400`. Applicable to 1 of 462 methods.*
* [`CreateLiveSessionResponseBody`](./src/models/errors/createlivesessionresponsebody.ts): Invalid session configuration, SDP offer, transport, or model. Status code `400`. Applicable to 1 of 462 methods.*
* [`SearchWebResponseBody`](./src/models/errors/searchwebresponsebody.ts): Invalid request, unusable workspace integration, or a blocking guardrail. Check the request fields and workspace integration settings. Status code `400`. Applicable to 1 of 462 methods.*
* [`CreateModerationResponseBody`](./src/models/errors/createmoderationresponsebody.ts): Returns validation error. Status code `400`. Applicable to 1 of 462 methods.*
* [`CreateClassifyResponseBody`](./src/models/errors/createclassifyresponsebody.ts): Malformed JSON, missing or unsupported model, or invalid retry, timeout, or fallback fields. Status code `400`. Applicable to 1 of 462 methods.*
* [`CreateDecisionsResponseBody`](./src/models/errors/createdecisionsresponsebody.ts): Malformed JSON, missing or unsupported model, or invalid retry, timeout, or fallback fields. Status code `400`. Applicable to 1 of 462 methods.*
* [`CompactResponseResponsesResponseBody`](./src/models/errors/compactresponseresponsesresponsebody.ts): Unauthorized. Status code `401`. Applicable to 1 of 462 methods.*
* [`CreateRouterResponseResponsesResponseBody`](./src/models/errors/createrouterresponseresponsesresponsebody.ts): Authentication required. See https://docs.orq.ai/reference/errors for the error codes. Status code `401`. Applicable to 1 of 462 methods.*
* [`DeleteResponseResponseBody`](./src/models/errors/deleteresponseresponsebody.ts): Missing, invalid, expired or revoked API key. Status code `401`. Applicable to 1 of 462 methods.*
* [`RetrieveResponseResponsesResponseBody`](./src/models/errors/retrieveresponseresponsesresponsebody.ts): Missing, invalid, expired or revoked API key. Status code `401`. Applicable to 1 of 462 methods.*
* [`ListResponseInputItemsResponsesResponseBody`](./src/models/errors/listresponseinputitemsresponsesresponsebody.ts): Missing, invalid, expired or revoked API key. Status code `401`. Applicable to 1 of 462 methods.*
* [`CreateAnthropicMessageAnthropicResponseBody`](./src/models/errors/createanthropicmessageanthropicresponsebody.ts): Missing or invalid API key. Status code `401`. Applicable to 1 of 462 methods.*
* [`CountAnthropicMessageTokensAnthropicResponseBody`](./src/models/errors/countanthropicmessagetokensanthropicresponsebody.ts): Missing or invalid API key. Status code `401`. Applicable to 1 of 462 methods.*
* [`ListAnthropicModelsAnthropicResponseBody`](./src/models/errors/listanthropicmodelsanthropicresponsebody.ts): Missing or invalid API key. Status code `401`. Applicable to 1 of 462 methods.*
* [`RetrieveAnthropicModelAnthropicResponseBody`](./src/models/errors/retrieveanthropicmodelanthropicresponsebody.ts): Missing or invalid API key. Status code `401`. Applicable to 1 of 462 methods.*
* [`ListBatchesBatchesResponseBody`](./src/models/errors/listbatchesbatchesresponsebody.ts): Missing, invalid, expired or revoked API key. Status code `401`. Applicable to 1 of 462 methods.*
* [`CreateBatchBatchesResponseBody`](./src/models/errors/createbatchbatchesresponsebody.ts): Missing, invalid, expired or revoked API key. Status code `401`. Applicable to 1 of 462 methods.*
* [`RetrieveBatchBatchesResponseBody`](./src/models/errors/retrievebatchbatchesresponsebody.ts): Missing, invalid, expired or revoked API key. Status code `401`. Applicable to 1 of 462 methods.*
* [`CancelBatchBatchesResponseBody`](./src/models/errors/cancelbatchbatchesresponsebody.ts): Missing, invalid, expired or revoked API key. Status code `401`. Applicable to 1 of 462 methods.*
* [`DownloadBatchResultsBatchesResponseBody`](./src/models/errors/downloadbatchresultsbatchesresponsebody.ts): Missing, invalid, expired or revoked API key. Status code `401`. Applicable to 1 of 462 methods.*
* [`CreateLiveSessionLiveResponseBody`](./src/models/errors/createlivesessionliveresponsebody.ts): Missing or invalid API key. Status code `401`. Applicable to 1 of 462 methods.*
* [`SearchWebWebsearchResponseBody`](./src/models/errors/searchwebwebsearchresponsebody.ts): Missing or invalid API key. Send a valid API key in the Authorization header. Status code `401`. Applicable to 1 of 462 methods.*
* [`CreateEmbeddingResponseBody`](./src/models/errors/createembeddingresponsebody.ts): Authentication required. Status code `401`. Applicable to 1 of 462 methods.*
* [`CreateClassifyRouterClassifyResponseBody`](./src/models/errors/createclassifyrouterclassifyresponsebody.ts): Missing, invalid, expired or revoked API key. Status code `401`. Applicable to 1 of 462 methods.*
* [`CreateDecisionsRouterDecisionsResponseBody`](./src/models/errors/createdecisionsrouterdecisionsresponsebody.ts): Missing, invalid, expired or revoked API key. Status code `401`. Applicable to 1 of 462 methods.*
* [`ListRealtimeModelsResponseBody`](./src/models/errors/listrealtimemodelsresponsebody.ts): Missing or invalid API key. Status code `401`. Applicable to 1 of 462 methods.*
* [`RetrieveRealtimeModelResponseBody`](./src/models/errors/retrieverealtimemodelresponsebody.ts): Missing or invalid API key. Status code `401`. Applicable to 1 of 462 methods.*
* [`CreateLiveSessionLiveResponseResponseBody`](./src/models/errors/createlivesessionliveresponseresponsebody.ts): Credits or a matching spending limit cannot cover the session. Status code `402`. Applicable to 1 of 462 methods.*
* [`SearchWebWebsearchResponseResponseBody`](./src/models/errors/searchwebwebsearchresponseresponsebody.ts): Managed search requires a positive platform credit balance. Add credits before retrying. BYOK does not require platform credits. Status code `402`. Applicable to 1 of 462 methods.*
* [`DeleteResponseResponsesResponseBody`](./src/models/errors/deleteresponseresponsesresponsebody.ts): The API key lacks permission to delete responses. Status code `403`. Applicable to 1 of 462 methods.*
* [`RetrieveResponseResponsesResponseResponseBody`](./src/models/errors/retrieveresponseresponsesresponseresponsebody.ts): The API key lacks permission to view responses. Status code `403`. Applicable to 1 of 462 methods.*
* [`ListResponseInputItemsResponsesResponseResponseBody`](./src/models/errors/listresponseinputitemsresponsesresponseresponsebody.ts): The API key lacks permission to view responses. Status code `403`. Applicable to 1 of 462 methods.*
* [`ListBatchesBatchesResponseResponseBody`](./src/models/errors/listbatchesbatchesresponseresponsebody.ts): The API key lacks the `batches` permission. Returns `permission_denied`. Status code `403`. Applicable to 1 of 462 methods.*
* [`CreateBatchBatchesResponseResponseBody`](./src/models/errors/createbatchbatchesresponseresponsebody.ts): The API key lacks the `batches` permission, or `classify` for Decisions batches. Returns `permission_denied`. Status code `403`. Applicable to 1 of 462 methods.*
* [`RetrieveBatchBatchesResponseResponseBody`](./src/models/errors/retrievebatchbatchesresponseresponsebody.ts): The API key lacks the `batches` permission. Returns `permission_denied`. Status code `403`. Applicable to 1 of 462 methods.*
* [`CancelBatchBatchesResponseResponseBody`](./src/models/errors/cancelbatchbatchesresponseresponsebody.ts): The API key lacks the `batches` permission. Returns `permission_denied`. Status code `403`. Applicable to 1 of 462 methods.*
* [`DownloadBatchResultsBatchesResponseResponseBody`](./src/models/errors/downloadbatchresultsbatchesresponseresponsebody.ts): The API key lacks the `batches` permission. Returns `permission_denied`. Status code `403`. Applicable to 1 of 462 methods.*
* [`CreateLiveSessionLiveResponse403ResponseBody`](./src/models/errors/createlivesessionliveresponse403responsebody.ts): The API key lacks realtime.execute or cannot access the model. Status code `403`. Applicable to 1 of 462 methods.*
* [`SearchWebWebsearchResponse403ResponseBody`](./src/models/errors/searchwebwebsearchresponse403responsebody.ts): The API key lacks websearch.execute permission. Status code `403`. Applicable to 1 of 462 methods.*
* [`CreateClassifyRouterClassifyResponseResponseBody`](./src/models/errors/createclassifyrouterclassifyresponseresponsebody.ts): The API key lacks classify permission, or the workspace or project cannot access the model. Status code `403`. Applicable to 1 of 462 methods.*
* [`CreateDecisionsRouterDecisionsResponseResponseBody`](./src/models/errors/createdecisionsrouterdecisionsresponseresponsebody.ts): The API key lacks classify permission, or the workspace or project cannot access the model. Status code `403`. Applicable to 1 of 462 methods.*
* [`ListRealtimeModelsRealtimeModelsResponseBody`](./src/models/errors/listrealtimemodelsrealtimemodelsresponsebody.ts): The key lacks model.view. Status code `403`. Applicable to 1 of 462 methods.*
* [`RetrieveRealtimeModelRealtimeModelsResponseBody`](./src/models/errors/retrieverealtimemodelrealtimemodelsresponsebody.ts): The key lacks model.view. Status code `403`. Applicable to 1 of 462 methods.*
* [`DeleteAgentResponseBody`](./src/models/errors/deleteagentresponsebody.ts): Agent not found. The specified agent key does not exist in the workspace or has already been deleted. Status code `404`. Applicable to 1 of 462 methods.*
* [`RetrieveAgentRequestResponseBody`](./src/models/errors/retrieveagentrequestresponsebody.ts): Agent not found. The specified agent key does not exist in the workspace or you do not have permission to access it. Status code `404`. Applicable to 1 of 462 methods.*
* [`UpdateAgentResponseBody`](./src/models/errors/updateagentresponsebody.ts): Agent not found. The specified agent key does not exist in the workspace or you do not have permission to modify it. Status code `404`. Applicable to 1 of 462 methods.*
* [`StreamRunAgentResponseBody`](./src/models/errors/streamrunagentresponsebody.ts): Model not found. Status code `404`. Applicable to 1 of 462 methods.*
* [`StreamAgentResponseBody`](./src/models/errors/streamagentresponsebody.ts): Agent not found. Status code `404`. Applicable to 1 of 462 methods.*
* [`UpdatePromptResponseBody`](./src/models/errors/updatepromptresponsebody.ts): Prompt not found. Status code `404`. Applicable to 1 of 462 methods.*
* [`DeletePromptResponseBody`](./src/models/errors/deletepromptresponsebody.ts): Prompt not found. Status code `404`. Applicable to 1 of 462 methods.*
* [`GetPromptVersionResponseBody`](./src/models/errors/getpromptversionresponsebody.ts): Not Found - The prompt or prompt version does not exist. Status code `404`. Applicable to 1 of 462 methods.*
* [`GetEvalsResponseBody`](./src/models/errors/getevalsresponsebody.ts): Workspace ID is not found on the request. Status code `404`. Applicable to 1 of 462 methods.*
* [`CreateEvalResponseBody`](./src/models/errors/createevalresponsebody.ts): Workspace ID is not found on the request. Status code `404`. Applicable to 1 of 462 methods.*
* [`GetEvalResponseBody`](./src/models/errors/getevalresponsebody.ts): No evaluator with this id exists in the authenticated workspace, or the request carries no workspace. Status code `404`. Applicable to 1 of 462 methods.*
* [`DeleteEvalResponseBody`](./src/models/errors/deleteevalresponsebody.ts): Workspace ID is not found on the request. Status code `404`. Applicable to 1 of 462 methods.*
* [`UpdateEvalResponseBody`](./src/models/errors/updateevalresponsebody.ts): Workspace ID is not found on the request. Status code `404`. Applicable to 1 of 462 methods.*
* [`PostV2FeedbackFeedbackResponseBody`](./src/models/errors/postv2feedbackfeedbackresponsebody.ts): Workspace, trace, or feedback property was not found. Status code `404`. Applicable to 1 of 462 methods.*
* [`PostV2FeedbackRemoveResponseBody`](./src/models/errors/postv2feedbackremoveresponsebody.ts): Workspace ID is not found on the request. Status code `404`. Applicable to 1 of 462 methods.*
* [`RetrieveModelResponseBody`](./src/models/errors/retrievemodelresponsebody.ts): Model not found. Status code `404`. Applicable to 1 of 462 methods.*
* [`UpdateToolResponseBody`](./src/models/errors/updatetoolresponsebody.ts): Tool not found. Status code `404`. Applicable to 1 of 462 methods.*
* [`GetV2ToolsToolIdVersionsResponseBody`](./src/models/errors/getv2toolstoolidversionsresponsebody.ts): Tool not found. Status code `404`. Applicable to 1 of 462 methods.*
* [`GetV2ToolsToolIdVersionsVersionIdResponseBody`](./src/models/errors/getv2toolstoolidversionsversionidresponsebody.ts): Tool or version not found. Status code `404`. Applicable to 1 of 462 methods.*
* [`CreateRouterResponseResponsesResponseResponseBody`](./src/models/errors/createrouterresponseresponsesresponseresponsebody.ts): The requested model, integration, conversation, agent, agent version or tool was not found. See https://docs.orq.ai/reference/errors for the error codes. Status code `404`. Applicable to 1 of 462 methods.*
* [`DeleteResponseResponsesResponseResponseBody`](./src/models/errors/deleteresponseresponsesresponseresponsebody.ts): Response not found. Status code `404`. Applicable to 1 of 462 methods.*
* [`RetrieveResponseResponsesResponse404ResponseBody`](./src/models/errors/retrieveresponseresponsesresponse404responsebody.ts): Response not found. Status code `404`. Applicable to 1 of 462 methods.*
* [`ListResponseInputItemsResponsesResponse404ResponseBody`](./src/models/errors/listresponseinputitemsresponsesresponse404responsebody.ts): Response not found. Status code `404`. Applicable to 1 of 462 methods.*
* [`CreateAgentScheduleSchedulesResponseBody`](./src/models/errors/createagentscheduleschedulesresponsebody.ts): Agent (or agent version, when agent_tag is set) not found. Status code `404`. Applicable to 1 of 462 methods.*
* [`DeleteAgentScheduleResponseBody`](./src/models/errors/deleteagentscheduleresponsebody.ts): Schedule not found, or belongs to a different agent. Status code `404`. Applicable to 1 of 462 methods.*
* [`RetrieveAgentScheduleResponseBody`](./src/models/errors/retrieveagentscheduleresponsebody.ts): Schedule not found, or belongs to a different agent. Status code `404`. Applicable to 1 of 462 methods.*
* [`UpdateAgentScheduleSchedulesResponseBody`](./src/models/errors/updateagentscheduleschedulesresponsebody.ts): Schedule or agent version not found. Status code `404`. Applicable to 1 of 462 methods.*
* [`TriggerAgentScheduleSchedulesResponseBody`](./src/models/errors/triggeragentscheduleschedulesresponsebody.ts): Schedule not found, or belongs to a different agent. Status code `404`. Applicable to 1 of 462 methods.*
* [`RetrieveAnthropicModelAnthropicResponseResponseBody`](./src/models/errors/retrieveanthropicmodelanthropicresponseresponsebody.ts): Model not found. Status code `404`. Applicable to 1 of 462 methods.*
* [`CreateBatchBatchesResponse404ResponseBody`](./src/models/errors/createbatchbatchesresponse404responsebody.ts): The input file does not exist in the caller's projects. Status code `404`. Applicable to 1 of 462 methods.*
* [`RetrieveBatchBatchesResponse404ResponseBody`](./src/models/errors/retrievebatchbatchesresponse404responsebody.ts): No batch with this id is visible to the API key's projects. Status code `404`. Applicable to 1 of 462 methods.*
* [`CancelBatchBatchesResponse404ResponseBody`](./src/models/errors/cancelbatchbatchesresponse404responsebody.ts): No batch with this id is visible to the API key's projects. Status code `404`. Applicable to 1 of 462 methods.*
* [`DownloadBatchResultsBatchesResponse404ResponseBody`](./src/models/errors/downloadbatchresultsbatchesresponse404responsebody.ts): No batch with this id is visible to the API key's projects. Status code `404`. Applicable to 1 of 462 methods.*
* [`CreateLiveSessionLiveResponse404ResponseBody`](./src/models/errors/createlivesessionliveresponse404responsebody.ts): The requested model does not exist. Status code `404`. Applicable to 1 of 462 methods.*
* [`RetrieveRealtimeModelRealtimeModelsResponseResponseBody`](./src/models/errors/retrieverealtimemodelrealtimemodelsresponseresponsebody.ts): Realtime model unavailable to this project. Status code `404`. Applicable to 1 of 462 methods.*
* [`CreateClassifyRouterClassifyResponse408ResponseBody`](./src/models/errors/createclassifyrouterclassifyresponse408responsebody.ts): The final model call exceeded its timeout after available retries and fallbacks were exhausted. Status code `408`. Applicable to 1 of 462 methods.*
* [`CreateDecisionsRouterDecisionsResponse408ResponseBody`](./src/models/errors/createdecisionsrouterdecisionsresponse408responsebody.ts): The final model call exceeded its timeout after available retries and fallbacks were exhausted. Status code `408`. Applicable to 1 of 462 methods.*
* [`DeleteAgentAgentsResponseBody`](./src/models/errors/deleteagentagentsresponsebody.ts): Agent has active deployments or runs in progress. Status code `409`. Applicable to 1 of 462 methods.*
* [`DeleteEvalEvalsResponseBody`](./src/models/errors/deleteevalevalsresponsebody.ts): The evaluator is still referenced as an evaluator or guardrail by one or more deployments. Status code `409`. Applicable to 1 of 462 methods.*
* [`DownloadBatchResultsBatchesResponse409ResponseBody`](./src/models/errors/downloadbatchresultsbatchesresponse409responsebody.ts): The batch has not reached a terminal status yet (`invalid_request`), or it has no result file (`output_unavailable` for a missing error or output file). Status code `409`. Applicable to 1 of 462 methods.*
* [`SearchWebWebsearchResponse415ResponseBody`](./src/models/errors/searchwebwebsearchresponse415responsebody.ts): Unsupported or missing Content-Type. Send application/json; an optional charset parameter is accepted. Status code `415`. Applicable to 1 of 462 methods.*
* [`SearchWebWebsearchResponse422ResponseBody`](./src/models/errors/searchwebwebsearchresponse422responsebody.ts): A configured guardrail evaluator could not complete its evaluation. Status code `422`. Applicable to 1 of 462 methods.*
* [`CreateClassifyRouterClassifyResponse422ResponseBody`](./src/models/errors/createclassifyrouterclassifyresponse422responsebody.ts): The state or a question violates the classification contract. Status code `422`. Applicable to 1 of 462 methods.*
* [`CreateDecisionsRouterDecisionsResponse422ResponseBody`](./src/models/errors/createdecisionsrouterdecisionsresponse422responsebody.ts): The state or a question violates the classification contract. Status code `422`. Applicable to 1 of 462 methods.*
* [`CreateTranscriptionResponseBody`](./src/models/errors/createtranscriptionresponsebody.ts): Returns validation error. Status code `422`. Applicable to 1 of 462 methods.*
* [`CreateTranslationResponseBody`](./src/models/errors/createtranslationresponsebody.ts): Returns validation error. Status code `422`. Applicable to 1 of 462 methods.*
* [`CreateRouterResponseResponsesResponse429ResponseBody`](./src/models/errors/createrouterresponseresponsesresponse429responsebody.ts): Rate limit or budget exceeded. See https://docs.orq.ai/ai-gateway/features/rate-limits for the error codes. Status code `429`. Applicable to 1 of 462 methods.*
* [`CreateAnthropicMessageAnthropicResponseResponseBody`](./src/models/errors/createanthropicmessageanthropicresponseresponsebody.ts): Rate limit reached. Status code `429`. Applicable to 1 of 462 methods.*
* [`CreateLiveSessionLiveResponse429ResponseBody`](./src/models/errors/createlivesessionliveresponse429responsebody.ts): A rate limit or budget was reached. Status code `429`. Applicable to 1 of 462 methods.*
* [`SearchWebWebsearchResponse429ResponseBody`](./src/models/errors/searchwebwebsearchresponse429responsebody.ts): A workspace or provider rate limit, or a matching budget, was reached. Wait before retrying or raise the budget. Status code `429`. Applicable to 1 of 462 methods.*
* [`CreateClassifyRouterClassifyResponse429ResponseBody`](./src/models/errors/createclassifyrouterclassifyresponse429responsebody.ts): A plan rate limit, budget or provider rate limit was exceeded. Status code `429`. Applicable to 1 of 462 methods.*
* [`CreateDecisionsRouterDecisionsResponse429ResponseBody`](./src/models/errors/createdecisionsrouterdecisionsresponse429responsebody.ts): A plan rate limit, budget or provider rate limit was exceeded. Status code `429`. Applicable to 1 of 462 methods.*
* [`KnowledgeApiError`](./src/models/errors/knowledgeapierror.ts): An error has occured. Status code `500`. Applicable to 1 of 462 methods.*
* [`ListBatchesBatchesResponse500ResponseBody`](./src/models/errors/listbatchesbatchesresponse500responsebody.ts): An internal error occurred. Status code `500`. Applicable to 1 of 462 methods.*
* [`CreateBatchBatchesResponse500ResponseBody`](./src/models/errors/createbatchbatchesresponse500responsebody.ts): An internal error occurred. Status code `500`. Applicable to 1 of 462 methods.*
* [`RetrieveBatchBatchesResponse500ResponseBody`](./src/models/errors/retrievebatchbatchesresponse500responsebody.ts): An internal error occurred. Status code `500`. Applicable to 1 of 462 methods.*
* [`CancelBatchBatchesResponse500ResponseBody`](./src/models/errors/cancelbatchbatchesresponse500responsebody.ts): An internal error occurred. Status code `500`. Applicable to 1 of 462 methods.*
* [`DownloadBatchResultsBatchesResponse500ResponseBody`](./src/models/errors/downloadbatchresultsbatchesresponse500responsebody.ts): An internal error occurred. Status code `500`. Applicable to 1 of 462 methods.*
* [`SearchWebWebsearchResponse500ResponseBody`](./src/models/errors/searchwebwebsearchresponse500responsebody.ts): Unexpected gateway error. Include the trace ID, if available, when reporting the failure. Status code `500`. Applicable to 1 of 462 methods.*
* [`CreateClassifyRouterClassifyResponse500ResponseBody`](./src/models/errors/createclassifyrouterclassifyresponse500responsebody.ts): An internal model-resolution error occurred. Status code `500`. Applicable to 1 of 462 methods.*
* [`CreateDecisionsRouterDecisionsResponse500ResponseBody`](./src/models/errors/createdecisionsrouterdecisionsresponse500responsebody.ts): An internal model-resolution error occurred. Status code `500`. Applicable to 1 of 462 methods.*
* [`CompactResponseResponsesResponseResponseBody`](./src/models/errors/compactresponseresponsesresponseresponsebody.ts): Failed to compact conversation. Status code `502`. Applicable to 1 of 462 methods.*
* [`CreateLiveSessionLiveResponse502ResponseBody`](./src/models/errors/createlivesessionliveresponse502responsebody.ts): The upstream provider could not establish the session. Status code `502`. Applicable to 1 of 462 methods.*
* [`SearchWebWebsearchResponse502ResponseBody`](./src/models/errors/searchwebwebsearchresponse502responsebody.ts): The search provider, PII detector, or guardrail service failed. Invalid upstream credentials can also produce this response. Status code `502`. Applicable to 1 of 462 methods.*
* [`CreateClassifyRouterClassifyResponse502ResponseBody`](./src/models/errors/createclassifyrouterclassifyresponse502responsebody.ts): The upstream provider failed or returned an invalid classification response. Status code `502`. Applicable to 1 of 462 methods.*
* [`CreateDecisionsRouterDecisionsResponse502ResponseBody`](./src/models/errors/createdecisionsrouterdecisionsresponse502responsebody.ts): The upstream provider failed or returned an invalid classification response. Status code `502`. Applicable to 1 of 462 methods.*
* [`CreateAnthropicMessageAnthropicResponse503ResponseBody`](./src/models/errors/createanthropicmessageanthropicresponse503responsebody.ts): The upstream provider is overloaded. Status code `503`. Applicable to 1 of 462 methods.*
* [`CreateLiveSessionLiveResponse503ResponseBody`](./src/models/errors/createlivesessionliveresponse503responsebody.ts): Realtime usage accounting is unavailable. Status code `503`. Applicable to 1 of 462 methods.*
* [`SearchWebWebsearchResponse503ResponseBody`](./src/models/errors/searchwebwebsearchresponse503responsebody.ts): The gateway could not load workspace integrations. Retry when the credential store is available. Status code `503`. Applicable to 1 of 462 methods.*
* [`SearchWebWebsearchResponse504ResponseBody`](./src/models/errors/searchwebwebsearchresponse504responsebody.ts): The provider request timed out or was cancelled. Status code `504`. Applicable to 1 of 462 methods.*
* [`ResponseValidationError`](./src/models/errors/responsevalidationerror.ts): Type mismatch between the data returned from the server and the structure expected by the SDK. See `error.rawValue` for the raw value and `error.pretty()` for a nicely formatted multi-line string.

</details>

\* Check [the method documentation](#available-resources-and-operations) to see if the error is applicable.
<!-- End Error Handling [errors] -->

<!-- Start Server Selection [server] -->
## Server Selection

### Override Server URL Per-Client

The default server can be overridden globally by passing a URL to the `serverURL: string` optional parameter when initializing the SDK client instance. For example:
```typescript
import { Orq } from "@orq-ai/node";

const orq = new Orq({
  serverURL: "https://my.orq.ai",
  apiKey: process.env["ORQ_API_KEY"] ?? "",
});

async function run() {
  const result = await orq.deployments.invoke({
    key: "<key>",
    identity: {
      id: "contact_01ARZ3NDEKTSV4RRFFQ69G5FAV",
      displayName: "Jane Doe",
      email: "jane.doe@example.com",
      metadata: [
        {
          "department": "Engineering",
          "role": "Senior Developer",
        },
      ],
      logoUrl: "https://example.com/avatars/jane-doe.jpg",
      tags: [
        "hr",
        "engineering",
      ],
    },
    documents: [
      {
        text:
          "The refund policy allows customers to return items within 30 days of purchase for a full refund.",
        metadata: {
          fileName: "refund_policy.pdf",
          fileType: "application/pdf",
          pageNumber: 1,
        },
      },
      {
        text: "Premium members receive free shipping on all orders over $50.",
        metadata: {
          fileName: "membership_benefits.md",
          fileType: "text/markdown",
        },
      },
    ],
  });

  console.log(result);
}

run();

```
<!-- End Server Selection [server] -->

<!-- Start Custom HTTP Client [http-client] -->
## Custom HTTP Client

The TypeScript SDK makes API calls using an `HTTPClient` that wraps the native
[Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API). This
client is a thin wrapper around `fetch` and provides the ability to attach hooks
around the request lifecycle that can be used to modify the request or handle
errors and response.

The `HTTPClient` constructor takes an optional `fetcher` argument that can be
used to integrate a third-party HTTP client or when writing tests to mock out
the HTTP client and feed in fixtures.

The following example shows how to:
- route requests through a proxy server using [undici](https://www.npmjs.com/package/undici)'s ProxyAgent
- use the `"beforeRequest"` hook to add a custom header and a timeout to requests
- use the `"requestError"` hook to log errors

```typescript
import { Orq } from "@orq-ai/node";
import { ProxyAgent } from "undici";
import { HTTPClient } from "@orq-ai/node/lib/http";

const dispatcher = new ProxyAgent("http://proxy.example.com:8080");

const httpClient = new HTTPClient({
  // 'fetcher' takes a function that has the same signature as native 'fetch'.
  fetcher: (input, init) =>
    // 'dispatcher' is specific to undici and not part of the standard Fetch API.
    fetch(input, { ...init, dispatcher } as RequestInit),
});

httpClient.addHook("beforeRequest", (request) => {
  const nextRequest = new Request(request, {
    signal: request.signal || AbortSignal.timeout(5000)
  });

  nextRequest.headers.set("x-custom-header", "custom value");

  return nextRequest;
});

httpClient.addHook("requestError", (error, request) => {
  console.group("Request Error");
  console.log("Reason:", `${error}`);
  console.log("Endpoint:", `${request.method} ${request.url}`);
  console.groupEnd();
});

const sdk = new Orq({ httpClient: httpClient });
```
<!-- End Custom HTTP Client [http-client] -->

<!-- Start Debugging [debug] -->
## Debugging

You can setup your SDK to emit debug logs for SDK requests and responses.

You can pass a logger that matches `console`'s interface as an SDK option.

> [!WARNING]
> Beware that debug logging will reveal secrets, like API tokens in headers, in log messages printed to a console or files. It's recommended to use this feature only during local development and not in production.

```typescript
import { Orq } from "@orq-ai/node";

const sdk = new Orq({ debugLogger: console });
```

You can also enable a default debug logger by setting an environment variable `ORQ_DEBUG` to `true`, `1`, `yes` or `on` (case-insensitive). Any other value leaves it off.
<!-- End Debugging [debug] -->

<!-- Placeholder for Future Speakeasy SDK Sections -->

# Development

## Maturity

This SDK is in beta, and there may be breaking changes between versions without a major version update. Therefore, we recommend pinning usage
to a specific package version. This way, you can install the same version each time without breaking changes unless you are intentionally
looking for the latest version.

## Contributions

While we value open-source contributions to this SDK, this library is generated programmatically. Any manual changes added to internal files will be overwritten on the next generation. 
We look forward to hearing your feedback. Feel free to open a PR or an issue with a proof of concept and we'll do our best to include it in a future release. 

### SDK Created by [Speakeasy](https://www.speakeasy.com/?utm_source=@orq-ai/node&utm_campaign=typescript)
