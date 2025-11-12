# 🪴 The Sacred Fig Architecture

**A Living Model for Adaptive Software Systems**

---

**Author:** Sudhir Dudeja — Independent Researcher, OHOtech Labs  
**Version:** 1.0 (2025)  
**License:** Creative Commons BY 4.0  
**DOI:** Pending via Zenodo

---

## Abstract

The *Sacred Fig Architecture* proposes a biologically inspired reformation of classical software design, evolving from the *Hexagonal Architecture* toward a living, adaptive system model. Drawing from the anatomy of trees—specifically *Ficus religiosa* (the Peepal tree)—it introduces a structural metaphor where **Trunk**, **Roots**, **Canopy**, **Branches**, and **Aerial Roots** represent distinct architectural layers of truth, interaction, composition, infrastructure, and feedback.

Unlike static system blueprints, the Sacred Fig treats architecture as a *self-regulating organism*—capable of adaptation, feedback, and growth. By embedding telemetry and adaptive policies directly into the design, it redefines maintainability not as resistance to change, but as *graceful evolution.*

---

## 1. Introduction

Software architecture has long borrowed metaphors from engineering—pipes, layers, components, and walls. While effective for structural clarity, these metaphors fail to capture *adaptation*: how a system grows, senses, and learns from its environment.

The **Sacred Fig Architecture (FIG)** emerges as a response to this gap. Inspired by the living structure of a tree, it blends rigorous modular design with organic self-observation.

Where traditional architectures define boundaries, FIG defines **flows**.

Where classical systems isolate, FIG **integrates feedback**.

It evolves the *Hexagonal (Ports & Adapters)* pattern into a model that is not only testable and maintainable, but *aware*.

---

## 2. Origins and Evolution

The Sacred Fig Architecture descends conceptually from *Hexagonal Architecture* (Alistair Cockburn, 2005), *Clean Architecture* (Robert C. Martin, 2017), and *Onion Architecture*.

Each of these emphasized *separation of concerns* and *dependency inversion*.

However, none natively addressed **feedback, adaptability, or runtime self-awareness**.

| Architecture | Strength | Limitation | FIG Response |
|--------------|----------|------------|--------------|
| Hexagonal | Isolation and purity | Static, lacks feedback loops | Introduces Aerial Roots (telemetry and adaptation) |
| Clean | Testable boundaries | Verbose composition, limited feedback | Adds Canopy for dependency orchestration |
| Onion | Domain-centered layering | Hard to visualize runtime behavior | Adds organic metaphor for balance and growth |

Thus, FIG is not a rejection—but an **evolution**—of the hexagonal lineage: it keeps the purity of dependency flow while adding adaptability through feedback and telemetry.

---

## 3. Conceptual Model

FIG models the system as a living organism, with each layer representing a functional and philosophical role:

| Natural Element | FIG Layer | Description |
|-----------------|-----------|-------------|
| 🌳 **Trunk** | Domain Core | Defines the system's truth—entities, logic, rules. |
| 🍃 **Canopy** | Composition Layer | Connects and wires dependencies dynamically. |
| 🌿 **Branches** | UI / API Interfaces | Handle expression—interaction with users or other systems. |
| 🪴 **Roots** | Infrastructure Layer | Interface with environment—storage, network, system I/O. |
| 🌱 **Aerial Roots** | Feedback & Telemetry | Observe, adapt, and maintain equilibrium across the system. |

### The Design's North Star

**Everything depends on the domain, but the domain depends on nothing.**

This principle of *dependency inversion* ensures the Trunk remains pure, testable, and portable.

---

## 4. The Five Layers Explained

### 4.1 Trunk (Domain Core) 🌳

The **Trunk** is the system's source of truth. It contains:
- **Entities** and value objects
- **Domain services** implementing business rules
- **Use cases** coordinating application logic
- **Channel contracts** (inbound/outbound interfaces)

**Invariant:** The Trunk imports nothing from infrastructure or UI layers. All external interactions happen through abstract channels.

**Example:**
```typescript
// trunk/services/VectorProcessService.ts
export class VectorProcessService {
  constructor(
    private storage: StorageChannel,    // abstraction, not implementation
    private telemetry: TelemetryChannel
  ) {}
  
  async processVector(svg: string): Promise<ProcessedVector> {
    this.telemetry.emit('process.start', { size: svg.length });
    // Pure domain logic here
    return result;
  }
}
```

---

### 4.2 Roots (Infrastructure) 🪴

The **Roots** implement the outbound channels defined by the Trunk. They handle:
- **Storage** (databases, file systems)
- **Workers** (background processing, web workers)
- **External APIs** (third-party services)
- **Caching** and performance optimization

**Invariant:** Roots implement channel contracts but never contain business logic.

**Example:**
```typescript
// roots/storage/LocalStorageNode.ts
export class LocalStorageNode implements StorageChannel {
  async save(key: string, data: unknown): Promise<void> {
    // Infrastructure-specific implementation
    localStorage.setItem(key, JSON.stringify(data));
  }
}
```

---

### 4.3 Branches (UI/API Interfaces) 🌿

The **Branches** are the system's outward expression. They include:
- **React components** and UI state
- **CLI commands** and terminal interfaces
- **REST/GraphQL APIs**
- **WebSocket handlers**

**Invariant:** Branches never import from Roots directly. They communicate with the Trunk through inbound channels.

**Example:**
```typescript
// branches/ui/VectorEditorPanel.tsx
export function VectorEditorPanel() {
  const { processVector } = useVectorService(); // from Canopy
  
  const handleProcess = async () => {
    await processVector(svgData); // calls Trunk via channel
  };
  
  return <button onClick={handleProcess}>Process</button>;
}
```

---

### 4.4 Canopy (Composition) 🍃

The **Canopy** is where the system assembles itself. It provides:
- **Dependency injection** and service wiring
- **Configuration management**
- **Adaptive policies** based on feedback
- **Feature flags** and rollout controls

**Invariant:** The Canopy contains no business logic—only orchestration.

**Example:**
```typescript
// canopy/compose.ts
export function createVectorServices() {
  const storage = new LocalStorageNode();
  const telemetry = new ConsoleTelemetryNode();
  const worker = new WebWorkerNode();
  
  return new VectorProcessService(storage, telemetry, worker);
}
```

---

### 4.5 Aerial Roots (Feedback & Telemetry) 🌱

The **Aerial Roots** make FIG self-aware. They:
- **Collect metrics** from all layers
- **Aggregate telemetry** for analysis
- **Trigger adaptive policies** in the Canopy
- **Monitor system health** and performance

**Invariant:** Aerial Roots can influence configuration but never mutate domain logic.

**Example:**
```typescript
// aerial/feedback.ts
export class FeedbackProcessor {
  analyzeTelemetry(metrics: Metric[]): AdaptiveConfig {
    const avgLatency = calculateAverage(metrics, 'latency');
    
    if (avgLatency > THRESHOLD) {
      return { workerConcurrency: 2 }; // reduce load
    }
    
    return { workerConcurrency: 4 }; // normal operation
  }
}
```

---

## 5. The FIG Flow

### Upward Flow (Request Execution)

```
User Action → Branches (UI/API)
           → Canopy (routing)
           → Trunk (domain logic)
           → Roots (infrastructure)
           → External System
```

### Downward Flow (Feedback & Adaptation)

```
System Metrics → Roots (telemetry emission)
              → Aerial Roots (aggregation)
              → Canopy (policy adjustment)
              → Trunk (updated configuration)
```

This creates a **closed feedback loop** where the system observes and adapts to its own behavior.

---

## 6. Design Invariants (The Gurudrails)

To maintain architectural integrity, FIG enforces these invariants:

### 6.1 Trunk Purity
- ❌ No `import` from `react`, `dom`, or external SDKs
- ✅ Only channel interfaces and pure logic

### 6.2 Channel Boundaries Only
- ❌ Trunk cannot call Roots or Branches directly
- ✅ All communication through typed contracts

### 6.3 Logic-Free Canopy
- ❌ No business rules in composition layer
- ✅ Only dependency wiring and configuration

### 6.4 Mandatory Telemetry
- ❌ Silent services without observability
- ✅ Every major operation emits metrics

### 6.5 Promotion Policy
- ❌ Direct migration from experimental to core
- ✅ Requires: 3+ reuses, tests, telemetry, documentation

### 6.6 No Direct Branch ↔ Root Communication
- ❌ UI calling infrastructure directly
- ✅ Always mediated through Trunk

---

## 7. Promotion Policy

Components evolve through proven stability:

### From Edge to Core

1. **Experimental** (in Branches or Roots)
   - New feature, untested in production
   - May use temporary implementations

2. **Validated** (3+ reuses, telemetry present)
   - Used across multiple features
   - Performance metrics available

3. **Promoted to Trunk** (stable, tested, documented)
   - Becomes part of domain core
   - Full test coverage (≥80%)
   - API documentation complete

### Demotion Triggers

- Zero usage for 2+ releases
- Consistently degraded performance
- Failed telemetry checks

---

## 8. Implementation Lifecycle

### Stage 1: Seeding
Create minimal FIG tree structure with all five layers scaffolded.

### Stage 2: Growth
Expand functionality, stabilize contracts, add telemetry.

### Stage 3: Feedback
Activate Aerial Roots to collect and analyze metrics.

### Stage 4: Adaptation
Enable dynamic policy adjustments based on feedback.

### Stage 5: Pruning
Remove deprecated or unused components based on telemetry.

---

## 9. Real-World Application

### Scribe Animator Case Study

FIG is currently being validated in **Scribe Animator**, a vector animation platform.

**Implementation:**
- **Trunk:** Vector processing logic, timeline calculations
- **Roots:** File storage, web workers, canvas rendering
- **Branches:** React UI, timeline controls, asset panels
- **Canopy:** Service composition, performance policies
- **Aerial Roots:** Rendering telemetry, memory tracking

**Results:**
- ✅ Clean domain isolation
- ✅ Simplified debugging via centralized telemetry
- ✅ Dynamic rendering strategy selection
- ✅ Architectural resilience during rapid feature development

---

## 10. Comparison with Other Architectures

| Aspect | Hexagonal | Clean | Onion | **FIG** |
|--------|-----------|-------|-------|---------|
| Dependency Direction | ✅ Inward | ✅ Inward | ✅ Inward | ✅ Inward |
| Feedback Loops | ❌ External | ❌ External | ❌ External | ✅ **Built-in** |
| Runtime Adaptation | ❌ No | ❌ No | ❌ No | ✅ **Yes** |
| Telemetry Integration | ⚠️ Add-on | ⚠️ Add-on | ⚠️ Add-on | ✅ **First-class** |
| Promotion Policy | ❌ No | ❌ No | ❌ No | ✅ **Enforced** |
| Biological Metaphor | ❌ No | ❌ No | ❌ No | ✅ **Living Tree** |

---

## 11. Theoretical Foundation

FIG extends classical architecture theory with four principles:

### 11.1 Organic Modularity
Each layer can grow, shrink, or regenerate independently without system-wide reconfiguration.

### 11.2 Adaptive Feedback
The system monitors itself and adjusts policies dynamically based on observed behavior.

### 11.3 Living Boundaries
Instead of rigid APIs, FIG uses evolving channel contracts with semantic versioning.

### 11.4 Promotion Through Proof
Components migrate from experimental to stable only after demonstrating reliability through telemetry.

---

## 12. Enforcement and Verification

### Automated Checks

| Invariant | Enforcement Method |
|-----------|-------------------|
| No upstream imports | ESLint rule: `no-inverse-dependency` |
| Channel completeness | CI script validates channel registry |
| Feedback presence | Telemetry coverage report |
| Trunk purity | Static analysis bans non-domain imports |
| Promotion requirements | Git hooks check test coverage + docs |

### CI/CD Integration

```yaml
# .github/workflows/fig-validation.yml
- name: Validate FIG Invariants
  run: |
    npm run lint:fig-structure
    npm run test:channel-contracts
    npm run verify:telemetry-coverage
```

---

## 13. Benefits

### For Developers
- Clear separation of concerns
- Predictable dependency flow
- Easy to test and mock
- Self-documenting structure

### For Teams
- Shared architectural vocabulary
- Consistent patterns across features
- Built-in observability
- Easier onboarding

### For Systems
- Graceful evolution under change
- Dynamic performance tuning
- Resilient to feature sprawl
- Self-healing through feedback

---

## 14. Limitations and Trade-offs

### When FIG Might Be Overkill
- Simple CRUD applications
- Prototypes without production goals
- Systems with no performance constraints
- Teams unfamiliar with DDD/Hexagonal patterns

### Complexity Considerations
- Initial setup more verbose than flat structures
- Requires discipline to maintain invariants
- Telemetry overhead (mitigated by sampling)
- Learning curve for new team members

---

## 15. Future Directions

### Research Opportunities
- Formal verification of FIG invariants using type systems
- Machine learning for adaptive policy optimization
- Visual tooling for FIG tree visualization
- Integration with chaos engineering

### Tooling Needs
- FIG scaffolding CLI
- Static analysis linters
- Real-time telemetry dashboards
- Architectural drift detection

---

## 16. Conclusion

The Sacred Fig Architecture reimagines software not as a machine, but as a living ecosystem.

Its layers—trunk, roots, branches, canopy, and aerial roots—work in balance, sustained by feedback and guided by growth.

Where traditional architecture ends at design, FIG continues through adaptation.

Where systems once sought stability, FIG seeks *equilibrium*.

**If Hexagonal taught us to build boundaries,  
FIG teaches us to build balance.**

---

## 17. References

1. Alistair Cockburn, *Hexagonal Architecture*, 2005
2. Robert C. Martin, *Clean Architecture*, 2017
3. Eoin Woods & Nick Rozanski, *Software Systems Architecture*, 2012
4. Neal Ford et al., *Building Evolutionary Architectures*, O'Reilly, 2017
5. J. Klein & B. Schmerl, "Adaptive Systems and Architectural Reflection," IEEE TSE, 2010
6. Mark Richards, *Software Architecture Patterns*, O'Reilly, 2015
7. M. Shaw & D. Garlan, *Software Architecture: Perspectives on an Emerging Discipline*, Prentice Hall, 1996
8. M. Henshaw, "Bio-Inspired Computing for Adaptive Systems," Elsevier, 2020
9. S. Boyd, "Feedback Systems: An Introduction for Scientists and Engineers," Cambridge Press, 2018
10. S. Dudeja, *The Sacred Fig Architecture*, OHOtech Labs, 2025

---

## Appendix A: Quick Reference

### Layer Symbols
- 🌳 Trunk (Domain Core)
- 🪴 Roots (Infrastructure)
- 🌿 Branches (UI/API)
- 🍃 Canopy (Composition)
- 🌱 Aerial Roots (Feedback)

### Key Commands
```bash
# Validate FIG structure
npm run validate:fig

# Check telemetry coverage
npm run telemetry:coverage

# Run promotion eligibility check
npm run check:promotable
```

### Channel Contract Template
```typescript
export interface MyChannel {
  send(data: MyData): Promise<void>;
  receive(): Observable<MyData>;
}
```

---

## Appendix B: Minimal Example

See `examples/minimal-fig-tree/` for a complete working implementation.

---

**© 2025 Sudhir Dudeja**  
Licensed under Creative Commons Attribution 4.0 International (CC BY 4.0)
