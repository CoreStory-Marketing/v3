# V3 proof content sources

## Slack Work Objects presentation

**Evidence cut:** 2026-11-16. **Maturity:** prototype walkthrough, not product launch.

`/slack-work-objects` presents Business Rules, Feature Briefs, and Change Reviews as collaborative views over source-grounded records. The 12-slide presentation uses illustrative Slack layouts and an in-memory simulated review, not live API calls. Publishing this page does not give a viewer access to the private pilot.

- Source: public AWS CardDemo, pinned to `59cc6c2fd7ebd7ef7925cad552a01a4b8b6e4d5e`, `app/cbl/CBTRN02C.cbl` lines 202–219 and 403–420. The displayed code excerpt is unmodified apart from layout and line-number annotation. Apache-2.0 license and attribution accompany the PDF.
- Source interpretation: equality passes the limit comparison; the later expiry check can overwrite reason 102 with 103. Zero at the pre-post gate is not proof that every subsequent write succeeds. Reason 109 can arise during account rewrite (545–559), with no intervening check before the next transaction-write call (440–442).
- Proposed intent: preserving both rejection reasons is hypothetical and unapproved. No CardDemo source change, runtime execution, or behavioral-equivalence claim.
- Connector evidence: retained source-project verification reports 38 offline tests passed and six injected faults caught. A bounded private pilot rendered one CoreStory-branded native card and recorded details/evidence activity and review records. No private messages, participant identities, service credentials, or local object URLs are published.
- Limits: history API entity metadata was not exposed; refresh verification, shared object hosting, multi-user authorization, automated extraction, and measured workflow reuse remain separate gates.
- Slack schema reference: https://docs.slack.dev/messaging/work-objects-implementation/.
- Product model reference: https://ontologies.corestory.ai/. The model-to-product path is a direction, not a claim of completed ingestion or writeback integration.

The page reuses V3's vendored CoreStory logos and fonts and inherits the existing authenticated route, including its approved reviewer audience. It adds no analytics or external image/font requests. The PDF is the same reviewed slide content, exported with the simulation reset. The original local concept deck remains a historical artifact; this V3 edition replaces its obsolete pre-activation status.

## vFDE for GitHub Copilot concept

**Evidence cut:** 2026-11-13

**Maturity:** Proposed concept · synthetic capability proof

The selected Microsoft-aligned coding-agent surface is GitHub Copilot CLI, not Microsoft 365 Copilot.
GitHub's official overview describes Copilot CLI as a terminal coding agent that can work interactively or programmatically, use plan mode, connect to MCP servers, and use custom agents, Agent Skills, and hooks:
https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-cli

GitHub's official Agent Skills documentation defines skills as folders containing a `SKILL.md` file and documents repository and personal skill locations:
https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills

GitHub's official custom-agent documentation distinguishes custom agents from skills and documents invoking agents in Copilot CLI:
https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/invoke-custom-agents

The canonical CoreStory inventory is the public repository and its machine-readable discovery index:
https://github.com/CoreStoryAI/agent-skills
https://raw.githubusercontent.com/CoreStoryAI/agent-skills/main/.well-known/agent-skills/index.json

The page's captured catalog and generated manifest preserve all canonical names, plugins, descriptions, URLs, digests, and hosted or local-first modes.
The generic SKILL.md packaging claim does not establish that each CoreStory workflow has been exercised in Copilot CLI.
CoreStory MCP configuration and OAuth remain separate from skill installation.
The `constraint-tickets` exception is narrow: its canonical workflow may generate Copilot CLI hook files that a human reviews and manually installs.
No Microsoft endorsement, Marketplace availability, tenant deployment, customer integration, or production runtime is claimed.

## PE-002: network-isolated Plot appliance

**Evidence cut:** 2026-11-13

**Public evidence ID:** PE-002

**Maturity:** Prototype; implementation available, no live deployment evidence

**Public source:** `https://github.com/CoreStoryAI/plot-airgap-poc` at `291d2ddd9bea6454759a35fd0b362a91c1dc0005`

The committed proof defines an Azure VM from an immutable gallery image, no public IP or NAT, subnet default outbound disabled, a deny-all outbound NSG, guest `nftables`, loopback-only Plot and llama.cpp listeners, and checksum-verified offline media.
CI statically validates the repository contract.
No Azure plan/apply, resource readback, guest firewall readback, listener readback, negative egress probe, offline startup, or Plot-to-model request has been retained yet.
Those controls remain **Available**, not **Validated**, until a deployed VM supplies that evidence.

Commercial sizing and cost estimates were retrieved from the Azure Retail Prices API for West US 2 using public consumption rates.
They exclude software licensing, operations, support, networking, reservations, savings plans, and taxes.
Azure Government and DoD availability, quota, capacity, and price require a Microsoft quote and region-specific confirmation.
Official sources: Microsoft Azure Retail Prices API documentation, Dsv5, NCasT4_v3, NCads A100 v4, ND H100 v5, and Azure Government region documentation.

## Agent Skills catalog

The `/skills` gallery is sourced from the public
[`CoreStoryAI/agent-skills`](https://github.com/CoreStoryAI/agent-skills)
repository and its `.well-known/agent-skills/index.json` discovery catalog.
The captured catalog contains 26 digest-pinned entries: 20 in the hosted
`corestory` plugin and 6 in the `corestory-local` plugin. Installation commands,
the per-organization MCP URL requirement, OAuth behavior, and local-first
network/account/telemetry boundary are taken from that repository's README and
manifests. The remote MCP URL is intentionally never embedded; users copy their
organization URL from CoreStory Settings → IDE Integrations.

## vFDE concept and synthetic proof

The `/vfde` page is a proposed reference assembly backed by a deterministic synthetic proof.
It does not represent a production distribution, automatic CoreStory MCP setup, completed customer work, or autonomous production readiness.

The capability snapshot in `evidence/vfde-agent-skills-index.json` was captured from the canonical discovery index on 2026-11-13.
It contains 26 entries: 20 in the hosted `corestory` plugin and 6 in the local-first `corestory-local` plugin.
The generator preserves every canonical name, plugin, type, description, URL, and digest, and derives delivery mode only from the canonical plugin.

Current goose mechanisms were checked against the official repository and documentation:

- `https://github.com/aaif-goose/goose` describes goose as an open-source local agent with desktop, CLI, API, provider, and MCP extension surfaces.
- `https://goose-docs.ai/docs/guides/context-engineering/using-skills` documents the built-in Skills platform extension and recommends `.agents/skills/` and `~/.agents/skills/`.
- `https://goose-docs.ai/docs/getting-started/using-extensions` documents custom command-line and remote Streamable HTTP MCP extensions through the UI, `goose configure`, and config files.
- `https://goose-docs.ai/docs/guides/recipes/` documents recipes as reusable packages of extensions, prompts, and settings.

These sources establish plausible assembly points, not end-to-end compatibility.
The CoreStory catalog skills were not exercised unchanged in goose.
Plugin namespaces, tool names, authentication, filesystem placement, permissions, and human checkpoints remain unsupported and unverified adaptations.
No direct native CoreStory skill installation command for goose or automatic CoreStory MCP configuration is claimed.

Regenerate the proof with:

```bash
python3 scripts/generate-vfde-proof.py \
  --catalog evidence/vfde-agent-skills-index.json \
  --manifest src/pages/vfde-capabilities.json \
  --mission-plan evidence/vfde-synthetic-mission-plan.json \
  --browser-data src/pages/vfde-capabilities.js
```

The generated mission plan is fictional, contains no customer data, retains explicit human checkpoints, and carries the unsupported/unverified goose-adaptation marker.

Private editorial ledger for the public `/proof` page. Public copy may expose the safe repository labels and commit identities below, but not Slack permalinks, private repository URLs, local paths, infrastructure details, or credentials.

**Evidence cut:** 2026-09-24  
**Public evidence ID:** PE-001  
**Public page decision:** one focused `/proof` page  
**Page maturity:** internal review candidate; not deployed or publicly launched

## November 2026 benchmark report (separate from PE-001)

The public `/benchmarks` page is a separate, scoped benchmark report. It must
not be used to enlarge the claims on `/proof` (PE-001), whose evidence cut and
method remain CardDemo-only.

| Source | Retrieval identity | Scope | Public treatment |
|---|---|---|---|
| CoreStory v3 Benchmarks artifact | Retained local download, `CoreStory v3 Benchmarks.html`; downloaded 2026-11-10 from the user-supplied shared artifact | Launch benchmark results dated October 2026: rule coverage, hidden-rule tickets, cost per rule found, and cost per completed fix | Publish scoped findings, method, and limitations; do not expose the private share URL/token or local path. |

| Proposed public claim | Exact source statement | Permitted scope | Limitation / public-safe wording |
|---|---|---|---|
| DeepSeek-V4.1-Flash with V3 fixed or flagged 76% of hard-ticket attempts, compared with Claude Opus 5.5 with V3 at 74%. | Open-weight models and hard-ticket result sections | Selected 14-ticket internal harness across four codebases | “In this hard-ticket benchmark, DeepSeek-V4.1-Flash with V3 fixed or flagged 76% of attempts, compared with 74% for Claude Opus 5.5 with V3.” No general model-equivalency claim. |
| DeepSeek-V4.1-Flash with V3 cost approximately one-tenth as much per completed fix as Claude Opus 5.5 with V3. | Open-weight model callout and cost note | List-price model spend divided by completed fixes | “Approximately one-tenth the list-price cost per completed fix in this task set.” Excludes platform, implementation, review, and operating cost. |
| V3 lowered cost per rule found by 17–35% for tested frontier models. | Cost-efficiency section | Search task over the stated 250,000-line corpus | “17–35% lower model cost per rule found in this search task.” Not a total cost-of-ownership claim. |

The benchmark report says hard tickets were chosen because standalone agents fail
them, uses default settings without tuning for the hosted open-weight models,
and has not been independently reproduced. Those limits must remain next to any
published comparison.

## Source inventory

### Primary repository evidence

| Source | Immutable identity | Scope | Public treatment |
|---|---|---|---|
| Plot evaluation repository | `a62debfc6de88f2e62800a2e5705caa130e7018d` | CardDemo gate, retained scorecards, runbook, call-graph audit | Publish commit and paths as provenance labels; no private remote URL. |
| Gate definition | `eval/questions-carddemo-v2.json`, blob `5b029f5fa1a7cbafc6842ba03aa96772573798ce` | 13 questions, band bars, caveats | Public-safe. |
| Gate evaluator | `eval/run_gate.py`, blob `8cc7e0d837680538d527934f19c64c4d97df2f6c` | SQL/search scoring, grounding check, emitted verdict | Public-safe. |
| Passing 14b scorecard | `evidence/gate-scorecards/14b.md`, blob `486db4b7c0b7adc4f364daa82fd693e3ce701276` | 100/80/100; 59 findings; 474 evidence edges; zero unevidenced | Public-safe with scope and source-link boundary. |
| Passing 7b scorecard | `evidence/gate-scorecards/7b.md`, blob `a0450ef020a6a2449219a639468fd007e6cc1359` | 80/80/100; 197 findings; 584 evidence edges; zero unevidenced | Retained in ledger; not necessary on first page. |
| Failed drift scorecard | `evidence/gate-scorecards/gpt55-drifted.md`, blob `59c24306ee8e32743edf2910acba2dfe298a75d7` | 100/60/100; meaning below bar; retained failure | Public-safe and required to avoid selection bias. |
| Full replay notes | `RUNBOOK.md`, blob `215fa49c0a7571ab1756d4aba968ab1e22c9073b`; `eval/README.md`, blob `129bdecbff91bfce416ed328126d3b0a72bebd3a` | Prerequisites, commands, manual liveness/audit steps, known limits | Describe; do not publish private remote URL. |
| Call-graph audit | `evidence/callgraph-spike-carddemo.txt`, blob `dee1fac2a87e9e86595363ad47d5389e0bdc5c48` | 640 intra-program edges; one-program v2 audit; cross-file excluded | Internal ledger only for this page; requires more context than the core gate. |
| Kenobi/rubriCS repository | `6323d915098400258f0abfdb91a86f31d38f0231` | Distinct S1/S2/retrieval framework and historical CI references | Do not merge with PE-001. Useful for future method page after immutable results are assembled. |

The question set, evaluator, and three proof scorecards entered repository history together in commit `3c4459311f0295b80b43c169aa289c37345a6f9a` on 2026-07-12. The public evidence cut uses their unchanged blobs at the later reviewed Plot revision.

### Slack and decision evidence

Authorized channel export reviewed: 1,070 deduplicated messages spanning 2026-03-27 through 2026-10-28 UTC. John Bender is Slack user `UUAM66D2M` / `john.b`; 95 messages were John-authored. Slack timestamps below are private review coordinates, not public citations.

| Timestamp (UTC) | Author | Relevance | Evidentiary role |
|---|---|---|---|
| 2026-09-02 16:56 | John Bender | Deterministic scoring and avoidance of LLM-as-judge where possible | Method intent only. |
| 2026-09-22 18:05 | John Bender | “Ready” required built method, pre-registered expectations, mechanical score, comparator, logged result, and loggable failures | Maturity definition; not result proof. |
| 2026-09-22 18:08 | John Bender | Identified a separate evaluation repository as source of truth | Repository-discovery lead; not used for PE-001 because immutable local evidence was unavailable. |
| 2026-10-11 17:26 | John Bender | Rule-delivery work explicitly described as a local prototype, not production | Prevents product/production overclaim. |
| 2026-10-14 17:52 | John Bender | Small selected hidden-rule task results, caveated as requiring more evaluation | Excluded from public page: selected tasks and incomplete immutable provenance. |
| 2026-10-16 14:50 | John Bender | Public corpora become training data; CardDemo contamination concern | Restricts CardDemo to processing/gate evidence, not comparative understanding. |
| 2026-10-20 01:43 | John Bender | Tallgrass corpus and holdout description | Excluded pending immutable fixture/evaluator/result package. |
| 2026-10-22 20:38 | John Bender | 115/132 vs 111/132 retrieval result plus runner-budget confounds | Excluded pending exact result rows and scorer identity. |
| 2026-10-27 21:11 | John Bender | Pure cataloging favored Plot; value retrieval did not clearly separate from frontier models | Counterevidence against broad superiority. |
| 2026-10-28 17:51 | John Bender | Field-facing artifact posted | Collateral only; not primary result evidence. |

### Issues and reports

- Plot cross-file/CICS call-graph research remained unresolved in the reviewed Plot evidence.
- Internal issues concerning source-span extraction, failed re-ingest completion checks, and filename retrieval are corroborating leads, not public provenance.
- Screenshots, presentation decks, Claude artifacts, and field-facing summaries rank below committed definitions and scorecards and do not support a public number by themselves.

## Benchmark glossary

| Term | Meaning for PE-001 |
|---|---|
| Benchmark | Repeatable measurement workload against a named corpus with fixed questions and scoring rules. |
| Corpus | The source snapshot ingested into a Plot store; PE-001 uses AWS CardDemo, a public COBOL application. |
| Evaluator | `eval/run_gate.py`, the executable scorer. It is not the model under test. |
| Score | Per-item 0/1/2 outcome, normalized to a percentage within structure, meaning, or capability. |
| Pass/fail | Policy over band scores plus a hard zero-unevidenced-findings rule; it does not mean every individual check passed. |
| Baseline | Declared threshold or expected result used by a question. PE-001 is not a treatment-versus-control product comparison. |
| Holdout | Inputs reserved from development and tuning. No explicit PE-001 holdout is evidenced. |
| Fixture | Committed question definition and expected path/SQL result. The evaluated SQLite stores are not committed fixtures. |
| Admission | Structure ≥70%, meaning ≥70%, capability ≥50%, and zero unevidenced order-3-or-higher findings. |
| Evidence edge | Stored relationship connecting a higher-order finding to lower-order/source evidence. Presence does not establish entailment or correctness. |
| Available | Implemented and inspectable in a pinned repository. |
| Validated | Measured against a declared method with retained artifact. |
| Prototype | Exploratory implementation, not current product behavior. |
| Proposed | Planned method or capability without a result. |

## Chronology

| Date | Event | Interpretation |
|---|---|---|
| 2026-07-10 | Strategic CardDemo rerun documented structure/search results and a missing call graph | Initial measurement; later updates supersede parts of the narrative. |
| 2026-07-11 | Frontier refine and call-graph v2 evidence appended | Implementation evidence; call graph remains narrow and manually audited. |
| 2026-07-12 | Gate definition, evaluator, and PASS/PASS/FAIL proof scorecards committed | Canonical PE-001 evidence package. |
| 2026-09-24 | Reviewed Plot revision `a62debfc…` | Public evidence cut; the canonical artifact blobs remained unchanged. |
| 2026-10-16 | Team explicitly documented public-corpus contamination risk | Prevents comparative accuracy/generalization claims from CardDemo. |
| 2026-10-28 | Later private benchmark summary shared internally | Excluded because its immutable result package was not available in reviewed primary evidence. |

## Result table

| Corpus | Immutable revision | Method/evaluator | Sample size | Measured outcome | Status | Artifact | Caveats |
|---|---|---|---:|---|---|---|---|
| CardDemo COBOL, 14b lane | Plot `a62debfc…`; unchanged scorecard blob `486db4b…` | 5 structure + 5 meaning + 3 capability checks; hard grounding rule | 13 checks; 59 Tier-3 findings | structure 100%, meaning 80%, capability 100%; 474 evidence edges; 0 unevidenced | PASS | `evidence/gate-scorecards/14b.md` | One corpus; no explicit holdout; store and full run manifest absent; one meaning query missed. |
| CardDemo COBOL, 7b lane | Plot `a62debfc…`; scorecard blob `a0450ef…` | Same gate | 13; 197 Tier-3 findings | 80%, 80%, 100%; 584 evidence edges; 0 unevidenced | PASS | `evidence/gate-scorecards/7b.md` | Unpatched binary intentionally scored zero for the calls check; one meaning query missed. |
| CardDemo COBOL, drifted frontier lane | Plot `a62debfc…`; scorecard blob `59c2430…` | Same gate; completion model bound during ingest | 13; 367 Tier-3 findings | 100%, 60%, 100%; 3,923 evidence edges; 0 unevidenced | FAIL | `evidence/gate-scorecards/gpt55-drifted.md` | Configuration drift shifted grammarless-file retrieval; two meaning queries missed. |

## Claim-to-source matrix

| Proposed public claim | Exact source | Date / identity | Maturity | Permitted scope | Limitation / counterevidence | Public-safe wording | Confidence |
|---|---|---|---|---|---|---|---|
| A committed gate can distinguish a passing CardDemo lane from a retrieval/configuration drift failure. | `eval/questions-carddemo-v2.json`; `eval/run_gate.py`; 14b and drifted scorecards | 2026-07-12 artifacts at Plot `a62debfc…` | Validated | One public COBOL corpus, two retained configurations | Not a broad model comparison; stores/manifests absent | “The same 13-check gate passed the pinned 14b lane and rejected a drifted frontier lane whose meaning score fell below the pre-declared bar.” | High |
| 14b gate scores were 100/80/100 with zero unevidenced stored Tier-3 findings. | `evidence/gate-scorecards/14b.md` | blob `486db4b…` | Validated | Exact run artifact only | Source-link presence does not prove entailment or factual accuracy | “In the retained 14b CardDemo scorecard, structure/meaning/capability scored 100/80/100; all 59 counted Tier-3 findings had at least one evidence edge.” | High |
| Failed lane scored 100/60/100 and failed the 70% meaning bar. | `evidence/gate-scorecards/gpt55-drifted.md` | blob `59c2430…` | Validated | Exact drifted artifact only | Failure was configuration-sensitive; not a grounding failure | “The drifted lane failed: meaning scored 60% against a 70% bar, while structure and capability each scored 100%.” | High |
| The method is reproducible in principle from committed definitions. | `RUNBOOK.md`; `eval/README.md`; gate files | Plot `a62debfc…` | Available | Method and command path | Not independently replayed for this cut; stores/full manifests absent | “The method and evaluator are committed; independent replay still requires rebuilding the store and pinning configuration not embedded in the scorecards.” | High |
| Call-graph patch produced 640 edges with zero false edges in a hand audit. | `evidence/callgraph-spike-carddemo.txt` | blob `dee1fac…` | Prototype | One corpus; one 60-paragraph program audit | Cross-file/copybook/CICS excluded; manual audit | Withhold from first page; candidate detail for a future artifact-specific page. | Medium-high |
| Plot improves hidden-rule task outcomes. | Internal Slack reports and unavailable private artifacts | October 2026 | Prototype | Selected synthetic tasks only | Selection bias, prototype/product mismatch, incomplete immutable provenance | Withhold. | Low for public publication |
| Plot broadly outperforms a plain agent at rule retrieval. | Internal 115/132 vs 111/132 report | October 2026 | Prototype | One synthetic benchmark | Small separation, budget confounds, answer-key questions | Withhold. | Low for broad claim |

## Limitation register

1. **Single public corpus.** PE-001 covers CardDemo only; no multi-corpus generalization is permitted.
2. **No explicit holdout.** Questions and bars are fixed but no development/holdout split is evidenced.
3. **Public-corpus contamination.** CardDemo may be memorized; use it for implementation/gate behavior, not comparative understanding.
4. **Runner-as-grader.** SQL/path-match scoring is mechanical but not an independent evaluator of truth.
5. **No bundled stores.** The source corpus is public, but evaluated SQLite stores and complete run manifests are absent.
6. **Incomplete run identity.** Scorecards lack unique run IDs, corpus SHA, ingest binary SHA, and full model-role/configuration digest.
7. **Manual steps.** Liveness timing and call-graph precision audit are outside the executable verdict.
8. **Evidence-link semantics.** Zero unevidenced findings means each counted finding has an edge; it does not prove correct entailment, relevance, or completeness.
9. **Coverage limits.** Cross-file copybook and CICS `XCTL`/`LINK` flow were unresolved; modern target-language grammars were not demonstrated by PE-001.
10. **Configuration sensitivity.** The failed scorecard demonstrates retrieval can change when model binding changes ingest behavior.
11. **No independent reproduction.** No non-author replay from the runbook was verified for this evidence cut.
12. **No production inference.** Repository artifacts do not establish deployment reliability, adoption, customer outcomes, general availability, or universal accuracy.
13. **Private benchmark immaturity.** Tallgrass and agent-task results lack a complete public immutable package in the reviewed evidence.
14. **Current V3 overclaims.** Existing homepage phrases about zero production-breaking bugs, task lift, cost reduction, accuracy, universal citation, non-invention, and broad production scale are not supported by PE-001 and must not be repeated on `/proof`.

## Repository map

| Repository | Canonical contribution | What it proves | What it does not prove |
|---|---|---|---|
| Plot evaluation, `a62debfc…` | PE-001 gate, question set, evaluator, scorecards, runbook | A versioned CardDemo gate and retained pass/failure artifacts exist | Broad corpus quality, production readiness, independent reproduction |
| Kenobi/rubriCS, `6323d915…` | Deterministic S1 checks, LLM-judged S2, retrieval regression design | A separate tiered evaluation framework is implemented | Current end-to-end external environment quality; durable public results |
| John Bender’s later eval program | Synthetic corpora, hidden-rule tasks, run-log/process improvements | Slack establishes active methodology work and candid corrections | Immutable public results without repository artifacts and exact scorer/run pins |
| V3 | Public presentation layer | Can publish a dated, scoped evidence register | Does not create proof; all claims inherit source limitations |

## Page recommendation

Use **one `/proof` page**, not a page set.

Rationale:

- Only PE-001 currently has a compact, committed public-safe definition/result package.
- Splitting this volume across overview/method/results routes would hide limitations and provenance from the headline number.
- Later private benchmark work should not be mixed into PE-001 until exact fixtures, scorer revision, run rows, corrections, and publication boundaries are available.

Section outline and attached evidence:

1. **Why choose CoreStory** — orient an uninitiated reader to the product value: find the right code, explain why it matters, and show the source behind the answer.
2. **What was tested** — CardDemo, 13-check gate, Plot revision `a62debfc…`.
3. **Results** — verified-configuration PASS and changed-configuration FAIL scorecards; retain misses and denominator while translating internal lane terminology.
4. **Method** — question bands, 0/1/2 scoring, bars, hard grounding rule.
5. **Reproducibility** — runbook and committed paths; list missing stores/manifests and lack of independent replay.
6. **Limitations** — contamination, no holdout, runner-as-grader, evidence-link semantics, coverage/config sensitivity.
7. **Provenance** — commit and stable path labels, no private URLs.

Must remain internal: raw Slack links/export, private repository URLs, local paths, internal issue links, answer keys, credentials, private corpora, private run logs, customer data, infrastructure topology, and later benchmark numbers lacking an immutable reviewed package.

## Proposed local and shared learning concepts

Routes: `/resolution-gain` and `/shared-learning`. Both are **Proposed**, not shipped capabilities. These are editorial concepts; no customer collection, ingestion, or experiment was run for this publication.

Source inventory: one requester-supplied research summary, read in full; no duplicate inputs. Immutable content identity: SHA-256 `9ff13377e3228633976e18325b4c203342c985b7973d6ad5803a59e82a7b2ed9`. The original is not copied or linked here because it contains private research accounting and internal identities. This repository is public.

| Source section | Permitted use | Boundary |
|---|---|---|
| How the loop works | Approved questions; practice data; predeclared pass marks; sealed tests; script scoring; independent checking; enforced limits | Research-method inspiration, not customer-local implementation proof or a shipped product loop. |
| What did not work | Retain failures; more search cannot recover unextracted evidence; require results across groups | No promise of convergence or universal improvement. |
| What the evidence does not show yet | Mostly synthetic code and AI-written requests; small samples; better rules not yet better code; no outside reproduction at report time | No numeric research result or customer performance claim is republished. |
| Latest linking work | Narrow grouping evidence; limited coverage; perfect answer-key grouping as an upper bound | Do not describe upper bounds or practice runs as achieved product results. |
| Requester concept brief | Local gold-set subset optimization and on-demand customer action; separate reviewed metadata-to-synthetic global research | Product proposal only. Neither implementation nor privacy guarantees are established by the summary. |

Local proposal: customer-reviewed graph corrections, train/dev tuning, sealed holdout controlled by an independent evaluator, bounded budget/time, anti-overfit checks, diffs, approval and rollback. Naming recommendation: **Boost Resolution** (action), **Resolution Gain** (scoped measure), **hill-climbing** (technical method). Alternatives: Refine Understanding; Tune Intelligence.

Global proposal: separate privacy-gated research with the default-YES proposal versus admin-enrollment-first recommendation unresolved. An allowlist, aggregation, rare-signature suppression and reidentification review would precede metadata reuse. No code, names, prompts, answers, private labels or raw graph export. Synthetic provenance and independent real-code evaluation remain required. A metadata label does not establish privacy or absence of IP.

Brand: Control Room / Builder, using unchanged ds-v1 assets at `e5d3a37e1ef48b113e3ec3af8a804c6b055795a8`. Source-backed asset integrity checked against the canonical brand repository. No token additions. Website/source verification does not validate either proposed learning system.

## Ontology ecosystem page

**Canonical repository:** [corestory-oss/ontologies](https://github.com/corestory-oss/ontologies), committed revision [`2372cac861471abd72740635a9aebbb7d704ff02`](https://github.com/corestory-oss/ontologies/tree/2372cac861471abd72740635a9aebbb7d704ff02).

**Public-access blocker:** Anonymous HTTP checks returned 404 for all 21 distinct linked repository/download URLs. Separate checks of the repository root, raw README, and unauthenticated GitHub repository API also returned 404. Paths match the committed local source and its configured GitHub remote. A subsequent authenticated GitHub API read confirmed `private: true` and `visibility: private`; these are not public downloads. The page discloses this; confirm public access before launch. No repository visibility or access setting was changed.

**Scope:** `/ontologies` only. The page explains the public model and synthetic example; it does not establish current Plot extraction behavior or product deployment. Working-tree documentation, older standalone repositories, and historical marketing copy are not authorities for this cut.

| Page claim | Committed source paths at the revision above | Permitted interpretation |
|---|---|---|
| SAO is the Systems Abstraction Ontology, 3.0.0 candidate (unreleased); SpecSpec is the Specification & Evidence Ontology, 0.1.0 draft. | `README.md`; `ontologies/catalog.json`; `ontologies/sao/vocabulary/ontology.ttl`; `ontologies/specspec/vocabulary/ontology.ttl`; `docs/sao/README.md`; `docs/specspec/README.md` | Separate ontology namespaces and versions, distinct from the shared tooling version. No production-ready or hosted-release inference. |
| Both are Turtle-authored RDF/RDFS vocabularies with separate SHACL and optional OWL layers. | `README.md`; catalog product paths; `ontologies/*/manifests/`; `dist/` | Consumers explicitly load selected layers; no automatic network imports. LinkML is a retained SAO historical baseline, not the current authoring source. |
| SAO describes structure, behavior, domain concepts, and operating context. | `docs/sao/README.md`; `ontologies/sao/vocabulary/{structure,domain,behavior,code-containers,code-units,operations,infrastructure,observability,identity,authorization,testing,knowledge}.ttl` | The six-lens scope map is editorial organization, not an extraction pipeline or measured coverage. No class, enum, attribute, or inverse-pair totals are republished. |
| Requirements and acceptance criteria are normative; general claims may be descriptive, normative, or hypothetical. | `docs/specspec/model.md`; `ontologies/specspec/vocabulary/specifications.ttl`; `ontologies/specspec/shapes/specifications.ttl` | A requirement inherits Claim-level provenance but does not become proof of implementation. Origin, review disposition, and confidence are distinct. |
| The optional bridge has SoftwareSubjectLink, RequirementImplementationLink, and VerificationTestLink. | `ontologies/specspec/bridges/sao/vocabulary.ttl`; `ontologies/specspec/bridges/sao/shapes.ttl`; `docs/specspec/model.md` | Endpoint pairs are SpecElement/NamedEntity, Requirement/CallableUnit (with a descriptive basis Claim), and VerificationResult/TestCase. Core SpecSpec does not depend on SAO. No all-to-all equivalence or universal concept-to-SAO mapping. |
| The overdraft example is synthetic and separates obligation, observation, implementation assertion, and verification. | `examples/specspec/modernization/{README.md,graph.ttl,sao-links.ttl,sources.json}`; `examples/ecosystem/{README.md,software.ttl,manifest.json}` | `RequirementImplementationLink` points outward through `specsao:requirement`, `specsao:callable`, and `specsao:basis_claim`. The basis Claim points through `spec:supporting_anchors` to EvidenceAnchor, then `spec:snapshot` to SourceSnapshot. No direct requirement-to-callable predicate is invented. |
| The observed Java claim cites Account.java lines 5–8; the supplied requirement separately derives from the legacy claim. | `examples/specspec/modernization/graph.ttl`; `examples/specspec/modernization/source/Account.java`; `examples/specspec/modernization/sao-links.ttl`; `examples/ecosystem/software.ttl` | Line coordinates are one-based and inclusive. The implementation target is the synthetic SAO CallableUnit named Account.withdraw. The Java claim remains unreviewed. |
| Behavioral comparison is not_run, not passed. | `examples/specspec/modernization/graph.ttl`; `examples/specspec/modernization/source/check-report.txt`; both example READMEs | The criterion proposes rejection of 150.00 against 100.00 without reducing the balance. Validation does not execute either excerpt. Matching a guard does not prove whole-program equivalence. |
| Validation, reasoning, evidence judgment, and runtime verification are different tasks. | `README.md`; `docs/specspec/model.md`; `docs/specspec/README.md`; `docs/sao/README.md` | SHACL checks graph conformance; SpecSpec also needs SHACL-SPARQL. Local fixture digests/line bounds are checkable. General validation cannot establish external-source immutability, claim truth, or behavioral equivalence; it does not materialize OWL inferences. |
| Document representations and review are modeled, not a shipped regeneration engine. | `docs/specspec/model.md`; `docs/specspec/README.md`; `ontologies/specspec/vocabulary/representations.ttl` | SpecificationArtifact and ArtifactFragment remain distinct from software identity. Markdown is not required. No full append-only review history, lossless adapter, automatic regeneration, importer, renderer, or modernization engine is claimed. |
| Repository downloads and setup use canonical paths. | `ontologies/catalog.json`; `README.md`; `CONTRIBUTING.md`; `LICENSE` | All nine Turtle download links target committed `dist/` paths on the configured GitHub remote; anonymous access currently returns 404. The Nix ecosystem command follows the root README. Namespace IRIs are identifiers, not verified hosted routes. |

The primary source hierarchy is the root README and catalog for ecosystem identity and distributions, editable Turtle and SHACL for term semantics and constraints, and the committed fixture graph for example facts. Some SAO guide prose retains historical LinkML descriptions; it must not override the current Turtle source contract.

The page links to `main` for current guides and downloads and exposes the reviewed revision separately. Reproducible consumers should pin a revision. These are repository instructions, not a claim that the local Nix command or the sample programs were executed as part of this website edit.

Removed claims include the stale SAO name/version and numeric inventory, universal bidirectionality, near-perfect extraction accuracy, every-claim traceability, mandatory descriptive-only Markdown, and guaranteed preservation through automatic regeneration. The two-ontology narrative does not expand those claims elsewhere on the site.
