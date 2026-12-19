# V3 SaaS MCP distribution plan

Status: planning checklist

Decision: keep CoreStory's local `stdio` MCP for developer workflows, but wait to submit public Anthropic and OpenAI directory listings until V3 SaaS operates a production remote MCP service. Both transports should use the same tool definitions, schemas, annotations, authorization rules, and business logic.

## Intended distribution

| Channel | Transport | Distribution path |
|---|---|---|
| Claude Code | Local `stdio` | CLI/project configuration |
| Claude Desktop | Local `stdio` | CoreStory plugin or desktop extension |
| Other compatible local agents | Local `stdio` | Client-specific configuration |
| Claude web, mobile, and connector directory | Streamable HTTP over HTTPS | Anthropic remote connector |
| ChatGPT and hosted Codex/plugin directory | Streamable HTTP over HTTPS | OpenAI plugin backed by remote MCP |

A tunnel may be used for bounded development tests. It is not the production endpoint and must not be submitted as the public service.

## Phase 1 — stabilize the shared MCP contract

- [ ] Inventory every MCP tool, resource, prompt, and server instruction currently exposed over `stdio`.
- [ ] Establish one provider-neutral package for tool names, titles, descriptions, input/output schemas, annotations, and handlers.
- [ ] Keep transport startup separate from tool implementation so `stdio` and Streamable HTTP cannot drift.
- [ ] Give every tool an action-oriented name and human-readable title.
- [ ] Add accurate `readOnlyHint`, `destructiveHint`, and `openWorldHint` annotations.
- [ ] Split mixed read/write or catch-all tools into focused operations.
- [ ] Return concise structured results with stable identifiers; exclude credentials, debug payloads, and unnecessary personal data.
- [ ] Define compatibility rules so published tool names and schemas remain backward compatible.
- [ ] Add contract tests that run the same behavior suite through both transports.

Exit gate:

- One versioned tool contract passes locally over `stdio` and Streamable HTTP with equivalent behavior.

## Phase 2 — implement the V3 SaaS remote MCP service

- [ ] Deploy a stable public HTTPS endpoint, preferably `https://<production-domain>/mcp`.
- [ ] Support MCP Streamable HTTP. Do not make SSE the primary new transport.
- [ ] Select the permanent production origin before directory submission; changing the origin later may require a new listing or review.
- [ ] Keep the endpoint reachable from Anthropic and OpenAI infrastructure while protecting all private operations with authentication and authorization.
- [ ] Add health checks, graceful shutdown, bounded timeouts, rate limits, request-size limits, and concurrency controls.
- [ ] Add structured operational logs and metrics for initialization, authentication, tool latency, failures, and rate limiting without logging tokens or sensitive tool results.
- [ ] Define rollback and version deployment procedures.
- [ ] Store all created credentials and client secrets in Blue OpenBao before deployment or CI injection.

Exit gate:

- The production URL initializes successfully with MCP Inspector and remains healthy through a rollback exercise.

## Phase 3 — authentication, tenancy, and safety

- [ ] Implement OAuth for per-user access. Prefer current standards supported by both platforms rather than a shared organization API key.
- [ ] Publish OAuth discovery metadata and use exact approved redirect URIs.
- [ ] Map every request to an authenticated CoreStory user and tenant/workspace.
- [ ] Enforce authorization inside every handler; never rely on the model, client UI, or tool annotations as an authorization boundary.
- [ ] Apply least-privilege scopes and distinguish read, write, administrative, and destructive capabilities.
- [ ] Require explicit confirmation or a governed approval flow for consequential writes.
- [ ] Protect against cross-tenant identifiers, replay, confused-deputy behavior, SSRF, prompt-injection-driven actions, and oversized or malformed inputs.
- [ ] Define token revocation, account disconnect, retention, deletion, audit, and incident-response behavior.
- [ ] Ensure test/reviewer accounts do not require email, SMS, or other interactive MFA during marketplace review.

Exit gate:

- Access-matrix tests prove anonymous, wrong-tenant, expired, revoked, read-only, writer, and administrative behavior for every tool class.

## Phase 4 — product and compliance materials

- [ ] Finalize the production product name, one-line description, long description, categories, icon, company URL, documentation URL, privacy-policy URL, and support contact.
- [ ] Document setup, authentication, permissions, data handling, retention, deletion, and disconnect/revocation.
- [ ] Reconcile the privacy policy against every user-related field the MCP actually receives, stores, or returns.
- [ ] Prepare a fully populated reviewer tenant and test account.
- [ ] Create a use-case inventory with direct, indirect, edge-case, unauthorized, destructive, and out-of-scope prompts and expected results.
- [ ] Prepare screenshots only if CoreStory ships an MCP App/UI that requires them.
- [ ] Decide which CoreStory skills and use-case cards belong in each provider's plugin package; keep provider-neutral content shared and isolate provider-specific metadata.
- [ ] Complete CoreStory organization/business verification in the provider accounts used for publication.

Exit gate:

- A reviewer unfamiliar with CoreStory can connect, authenticate, execute every supported workflow, and understand the data and permission boundaries using only the supplied materials.

## Phase 5 — provider validation before submission

### Anthropic

- [ ] Add the production URL as a custom remote connector in the CoreStory Claude organization.
- [ ] Test every tool from Claude conversations on the intended supported surfaces.
- [ ] Confirm the endpoint is reachable from Anthropic infrastructure, not merely from the corporate network.
- [ ] Confirm OAuth behavior and requested scopes.
- [ ] Verify every tool has a title and the applicable read/write/destructive annotation.
- [ ] Prepare the connector submission in the Anthropic developer portal.
- [ ] If distributing local `stdio` capabilities, package them separately as a plugin/desktop extension; do not submit the local server as a remote connector.

### OpenAI

- [ ] Add the production server as a custom MCP plugin in ChatGPT.
- [ ] Test every tool and expected prompt on the ChatGPT and Codex surfaces targeted for publication.
- [ ] Confirm the production endpoint supports Streamable HTTP at a stable public HTTPS origin.
- [ ] Verify server instructions, schemas, structured results, security schemes, and safety annotations as imported by the tool scanner.
- [ ] Complete business verification for the publishing organization.
- [ ] Confirm the submitter has `api.apps.read` and `api.apps.write`.
- [ ] Create the public plugin draft containing the remote MCP details and any approved skills/UI.

Exit gate:

- The same release candidate passes the complete use-case suite in MCP Inspector, Claude, ChatGPT, and Codex with evidence retained for review.

## Phase 6 — release readiness gate

Do not submit either public listing until all items below are true:

- [ ] Permanent production domain and `/mcp` endpoint are live.
- [ ] Streamable HTTP initialization and every advertised tool pass.
- [ ] OAuth, tenancy, revocation, and least-privilege authorization pass.
- [ ] Tool contracts and annotations are final enough for backward-compatible maintenance.
- [ ] Privacy policy, documentation, support path, and company identity are live.
- [ ] Reviewer credentials and test data are ready and stable.
- [ ] Monitoring, alerting, rate limiting, rollback, and incident ownership are active.
- [ ] No credentials appear in source, manifests, tool metadata, test evidence, or logs.
- [ ] CoreStory leadership has reviewed the public claims and write-capability boundaries.

## Phase 7 — submit and operate

- [ ] Submit the Anthropic connector/plugin from the CoreStory organization.
- [ ] Submit the OpenAI plugin from the verified CoreStory business organization.
- [ ] Record submission IDs, versions, exact MCP origin, tool-contract revision, test evidence, and owners.
- [ ] Track provider findings and make fixes without breaking the published contract.
- [ ] After approval, publish each listing deliberately; approval alone is not publication.
- [ ] Monitor initialization failures, authentication failures, tool errors, latency, rate limits, and user-reported safety issues.
- [ ] Maintain a backward-compatible release process and resubmit material schema, metadata, capability, or origin changes when required.
- [ ] Retain the local `stdio` distribution for developer and desktop workflows unless product requirements change.

## Evidence package to retain

- Tool inventory and versioned schemas
- Security and access matrix
- MCP Inspector results
- Claude, ChatGPT, and Codex prompt/result suite
- OAuth discovery and redirect configuration
- Privacy/data-flow review
- Production health, latency, and error evidence
- Rollback test
- Reviewer account instructions
- Provider submission IDs and review correspondence

## Ownership

Use lean named ownership rather than a separate committee:

- Product: listing claims, use cases, skills/cards, supported workflows, and launch approval
- Engineering: shared MCP contract, transports, application behavior, and compatibility
- Platform: endpoint, OAuth integration, OpenBao credentials, deployment, monitoring, and rollback
- Security/privacy owner: threat model, scopes, retention, privacy-policy reconciliation, and review responses

## Current position

- Local `stdio` remains the supported near-term path for Claude Code/Desktop and compatible local clients.
- V3 SaaS remote MCP is a prerequisite for broad Claude web/mobile and ChatGPT directory distribution.
- Listing content and test cases can be prepared now, but public registration/submission waits for the release-readiness gate above.

## Authoritative references

- Anthropic Claude Code MCP transports: https://code.claude.com/docs/en/mcp
- Anthropic connector submission: https://claude.com/docs/connectors/building/submission
- Anthropic local versus remote connectors: https://support.claude.com/en/articles/11725091-when-to-use-desktop-and-web-connectors
- OpenAI custom MCP connection: https://developers.openai.com/api/docs/guides/custom-mcp-server
- OpenAI MCP server construction and deployment: https://developers.openai.com/plugins/build/mcp-server
- OpenAI remote MCP review requirements: https://developers.openai.com/plugins/deploy/app-review
