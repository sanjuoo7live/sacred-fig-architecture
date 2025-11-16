# FIG Evaluation: Vector Module Implementation

This document evaluates whether the `core/vector` module implements the Sacred Fig Architecture (FIG), focusing on Level 1 (Structural + Observability) and Level 2 (Self-evolving Trees).

## TL;DR — Verdict

- Level 1 (Structural + Observability): PASS (minor gaps)
  - Trunk purity, channel contracts, and canopy wiring are implemented; telemetry is pervasive; CI checks enforce boundaries.
- Level 2 (Self-Evolving Trees): PARTIAL
  - Aerial Roots (telemetry & computed policy) are implemented and used to adapt worker behavior. Promotes/demotes are signaled and consumed. However, automated, safe node switching and promotion/demotion wiring (i.e., dynamic canopy reconfiguration) is not fully implemented, and not every knob is applied dynamically across nodes.

## Files Reviewed (high level)
- `core/vector/canopy/compose.ts` — Canopy wiring
- `core/vector/trunk/services/VectorProcessAppService.ts` — Domain/Trunk orchestration
- `core/vector/trunk/channels/*` — Channels/ports
- `core/vector/roots/nodes/*` — Worker/Cache/Telemetry nodes
- `core/vector/aerial/*` — Telemetry, computed policy, signals
- `core/vector/canopy/adaptivePolicy.*`, `canopy/signalBridge.ts` — Canopy policy primitives
- `core/vector/tests/*` — Various parity/contract tests
- `scripts/check-vector-boundary-imports.mjs`, `analysis/invariants` — Enforcement infra

---

## Level 1 — Structural + Observability

What to expect at Level 1:
- Clear separation — Trunk contains domain logic only; Roots implement adapters; Branches include UIs; Canopy composes; Channels mediate communications.
- Observability — every major capability reports telemetry via TelemetryPort; events and metrics are consistent and discoverable.

Findings
- Trunk Purity: PASS
  - `trunk/channels` define typed contracts; `VectorProcessApp` consumes `WorkerChannel`, `CacheChannel`, and `TelemetryChannel`. No trunk → root/branch imports found.
  - Enforcement: `scripts/check-vector-boundary-imports.mjs` and `analysis/invariants` guard import rules.

- Channel Contracts: PASS
  - Channels are typed and used consistently.

- Canopy (Composition): PASS (minor enhancement suggested)
  - `createVectorServices()` wires nodes correctly and registers an aerial signal bridge. It reads `getCurrentFeedbackPolicy` at instantiation.

- Observability & Telemetry: PASS
  - `VectorProcessApp` emits `vector.process` events; `TelemetryNode` and `aerial/telemetry.*` collect and forward metrics to host telemetry.

- CI & Automated Checks: PASS
  - Developer invariants and boundary checks exist and are run in CI.

Minor gaps & risk areas (Level 1)
1. Telemetry metric naming is scattered (recommend a central metric registry or TypeScript enum).
2. Some knobs are only applied at initialization (e.g., `createVectorServices` reads `getCurrentFeedbackPolicy()` once), which reduces the effectiveness of dynamic runtime policies.
3. `CacheNode` does not currently react to policy-based TTL changes.

Level 1 Improvements (actionable)
- Add a canonical metric schema or `const` values for metric names to avoid drift and simplify dashboards.
- Add a `subscribeToPolicyChanges` API for canopy wiring so nodes can update knobs dynamically without re-composition.
- Add unit tests to supplement CI scripts for boundary checks with fast IDE feedback (e.g., a test failing early if `domain` imports `frontend` or `perfTelemetry`).

---

## Level 2 — Self-Evolving Trees

What to expect at Level 2:
- Aerial Roots compute policies and send signals; Canopy adapts via safe transformations. Promotion/demotion, audit, and governance are typical.

Findings
- Aerial computed policy: PASS
  - The implementation includes `ComputedPolicy` in `core/vector/aerial/state/index.ts` which aggregates metrics, persists history, computes `RuntimeAdaptationKnobs`, and emits `PROMOTE`/`DEMOTE`/`ALERT` signals when thresholds are crossed.

- Node-level behavioral adaptation: PARTIAL
  - `WorkerNode` consults `computedPolicy.getCounters()` for per-request adaptation (`topK` budgets) showing runtime adaptation in the worker.
  - Not all nodes are dynamically reconfigured (e.g., `CacheNode` lacks real-time TTL updates), and some knobs are only applied at composition time (`createVectorServices`).

- Signals & promotion/demotion: PARTIAL
  - Signals exist and are consumed by `canopy/signalBridge.ts` which triggers local `adaptivePolicy` actions (record/reset). However, `Canopy` lacks a promotion pipeline to safely replace or switch nodes.

- Safety & Governance: PARTIAL
  - Good: `shouldUpdatePolicy()` uses threshold deltas; `ComputedPolicy` persists history and snapshots to provide context.
  - Missing: canarying, rollback automation, and a policy audit trail (for human review) prior to applying non-local changes (for example: switching worker implementations).

Level 2 Improvements (actionable)
1. Dynamic Canopy Reconfiguration API
   - Implement `policyBus`/`policyEventEmitter` and a `subscribeToPolicyChanges()` in `canopy`. Add `updateKnobs()`/`applyPolicy()` to nodes to react to policy changes without a full re-compose.
2. Promotion / Demotion Workflow
   - Extend `canopy` to accept `PROMOTE`/`DEMOTE` signals as higher-order events that can trigger a safe, audited promotion: run smoke tests, incremental traffic reroutes, telemetry-based health checks, and a final commit. Provide `promoteRoot(rootId)` and `demoteRoot(rootId)` operations with an audit trail.
3. Coverage & Tests for Policy Behavior
   - Unit tests for `ComputedPolicy` (error rate and average response time triggers), integration tests for `WorkerNode` to ensure adaptive knobs apply, and e2e tests checking `PROMOTE`/`DEMOTE` flows cause consistent, safe changes.
4. Circuit Breakers & Rate Limiting
   - Add a rate limiter on policy-driven actions and a log-based audit trail for manual interventions; avoid repeated toggles (add exponential backoff for repeated `DEMOTE`/`PROMOTE`).

---

## Drawbacks and Trade-offs vs Traditional Approaches

- FIG pros observed in implementation:
  - Improved telemetry and adaptive tuning give the vector pipeline better robustness under varying load & failures.
  - Clear separation reduces accidental coupling with frontend and build-time imports.
  - Early enforcement scripts and invariants prevent architectural drift.

- FIG cons / trade-offs observed:
  - Complexity: runtime policy engines, persistence, and signal handling increase maintenance and operational cost.
  - Telemetry cost: storing and analyzing counters & histories uses space and processing.
  - Risk of oscillation: poorly-tuned policies can overreact to transient spikes; governance mitigations are necessary.

Comparison to classical approaches (Hexagonal / Clean): FIG's value-add is runtime adaptation and self-healing, but it adds operational overhead and a need for governance.

---

## Suggested Next Steps — Minimal Safe Changes

1. Add `subscribeToPolicyChanges()` in the canopy (small change, low risk). Make nodes implement `applyKnobs(knobs)` interface so they can respond to policy updates.
2. Add a `policyEventEmitter` and `policySnapshots` persistence for auditing.
3. Add a test scaffold for `ComputedPolicy` to validate that given telemetry counters produce knobs and signals as expected.
4. Add an integration test: simulate telemetry event stream to `computedPolicy`, and assert `WorkerNode` adapts budgets immediately and that `CacheNode` TTL can be updated via a new method.
5. Short term: centralize metric names and a telemetry schema file so dashboards and policy logic rely on a stable contract.

---

## Quick Verifiable Checklist
- [ ] `npm run check:vector-boundaries` passes in CI and for local PRs.
- [ ] Unit tests validate `computedPolicy` thresholds and knob derivation.
- [ ] Integration tests validate `WorkerNode` adapts budgets when `errorRate` increases and reverts when stabilized.
- [ ] Add a `policy` e2e test to validate `PROMOTE`/`DEMOTE` flows lead to audible, observable changes (audit logs).
- [ ] Add `cacheTtlMs` reconfiguration support in `CacheNode`.

## Closing Notes
The vector module follows FIG principles well at Level 1, with strong channel contracts, clear separation, telemetry, and CI enforcement. Level 2 features (policy & adaptation) are present and materially helpful, but there's more work to make canopy-driven promotion/demotion and dynamic, safe node reconfiguration production-grade. Suggested next steps focus on safe, incremental improvements: dynamically rewire nodes, add canary workflows, and increase test coverage for adaptive behavior.

If you'd like, I can:
- Implement a `SubscribeToPolicyChanges` API in `canopy` and a sample `updateKnobs` method in `WorkerNode`.
- Add a `ComputedPolicy` unit test file and a basic integration test showing a `PROMOTE`/`DEMOTE` effect.
- Add a `METRICS` file and a small linter rule that enforces metric names.

Pick one action and I'll implement it and associated tests.

— Evaluation done by automated static analysis + code review of the repository.
