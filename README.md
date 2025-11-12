# 🪴 The Sacred Fig Architecture

**A Living Model for Adaptive Software Systems**

[![License: CC BY 4.0](https://img.shields.io/badge/License-CC%20BY%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)

---

## Overview

The **Sacred Fig Architecture (FIG)** is a biologically-inspired software design pattern that evolves the classical Hexagonal Architecture toward a living, adaptive system model. Named after *Ficus religiosa* (the Peepal tree), it introduces five structural layers that work in balance: **Trunk** (domain core), **Roots** (infrastructure), **Branches** (UI/API), **Canopy** (composition), and **Aerial Roots** (feedback & telemetry).

Unlike static architectural blueprints, FIG treats software as a **self-regulating organism**—capable of adaptation, feedback-driven evolution, and graceful growth.

---

## What Makes FIG Different?

### 🌳 **From Static to Living**
Traditional architectures define rigid boundaries. FIG defines **flows**—where information moves upward as function and downward as adaptation.

### 🔄 **Built-in Feedback Loops**
The **Aerial Roots** layer continuously monitors system health, performance, and behavior, feeding insights back to the **Canopy** for dynamic policy adjustments—without violating domain purity.

### 🌱 **Organic Modularity**
Components can grow, evolve, and even be pruned based on real-world telemetry and usage patterns, following a **promotion policy** from experimental edges to stable core.

### 🧬 **Architectural DNA**
FIG enforces **design invariants** through automated checks, ensuring the system maintains balance between flexibility and integrity as it evolves.

---

## The Five Layers

| Layer | Symbol | Role | Description |
|-------|--------|------|-------------|
| **Trunk** | 🌳 | Domain Core | Pure business logic, entities, and use cases. Depends on nothing. |
| **Roots** | 🪴 | Infrastructure | Adapters for external systems: storage, workers, APIs. |
| **Branches** | 🌿 | UI/API Interfaces | User-facing components, CLI tools, HTTP endpoints. |
| **Canopy** | 🍃 | Composition | Dependency injection, service wiring, adaptive policies. |
| **Aerial Roots** | 🌱 | Feedback & Telemetry | Runtime observation, metrics collection, self-tuning. |

### The FIG Flow

```
Request Flow (Upward):
Roots → Trunk → Branches → Environment

Feedback Flow (Downward):
Environment → Aerial Roots → Canopy → Trunk → Roots
```

This dual-flow creates a **closed feedback loop** where the system observes itself and adapts dynamically.

---

## Key Principles

1. **Purity at the Core** — The Trunk contains only domain logic, with zero infrastructure dependencies
2. **Adaptation without Contamination** — Feedback can influence configuration but never mutate domain logic
3. **Channel-Based Communication** — All layer interactions happen through typed contracts
4. **Observability as First-Class** — Every service emits telemetry; silent components are considered "blind"
5. **Promotion Policy** — Components migrate from experimental (Branch) to stable (Trunk) only after proven reliability

---

## Repository Structure

```
sacred-fig-architecture/
├── README.md                    # This file
├── LICENSE                      # CC BY 4.0
├── whitepaper/
│   ├── sacred-fig-whitepaper.md # Complete theoretical framework
│   └── references.md            # Academic citations
├── fig-diagrams/
│   ├── README.md                # Diagram explanations
│   ├── sacred-fig-overview.png  # The living tree architecture
│   ├── dependency-flow.png      # Dependency inversion visualization
│   └── aerial-feedback.png      # Telemetry & adaptation loop
├── examples/
│   ├── minimal-fig-tree/        # Smallest possible FIG implementation
│   └── vector-processor/        # Reference implementation from Scribe Animator
└── docs/
    ├── design-invariants.md     # Architectural guardrails
    ├── promotion-policy.md      # Component lifecycle rules
    └── implementation-guide.md  # Step-by-step integration
```

---

## Quick Start

### Understanding the Layers

Start by reading the [whitepaper](./whitepaper/sacred-fig-whitepaper.md) to understand the conceptual model.

### Visualizing the Architecture

Explore the [architectural diagrams](./fig-diagrams/README.md) to see how layers interact.

### Implementing FIG

Check out the [minimal example](./examples/minimal-fig-tree/) for a hands-on demonstration.

---

## Real-World Usage

FIG is currently being validated in **Scribe Animator**, a vector animation platform that processes SVG paths, manages timeline states, and adapts rendering strategies based on device performance.

Key outcomes:
- ✅ Clean separation between UI, domain, and infrastructure
- ✅ Centralized telemetry without coupling
- ✅ Dynamic performance tuning without redeployment
- ✅ Resilience against feature sprawl

---

## Design Invariants (The Gurudrails)

FIG systems maintain balance through enforced invariants:

1. **No upstream imports** — Roots cannot import from Branches
2. **Channel contracts only** — Trunk communicates exclusively via typed interfaces
3. **Logic-free Canopy** — Composition layer contains no business rules
4. **Mandatory telemetry** — Every service must emit observable signals
5. **Promotion gates** — Edge → Core migration requires tests, telemetry, and documentation

These are verified automatically via CI/CD hooks and static analysis.

---

## Contributing

This is a living architectural model, and contributions are welcome:

- 📝 **Theoretical improvements** — Suggest refinements to the conceptual framework
- 🧪 **Implementation examples** — Share FIG-based projects or case studies
- 📊 **Tooling** — Build linters, generators, or visualization tools
- 📚 **Documentation** — Improve clarity, add translations, or create tutorials

Please open an issue or pull request to discuss your ideas.

---

## Citation

If you reference the Sacred Fig Architecture in research or publications:

```bibtex
@misc{dudeja2025sacredfig,
  author = {Dudeja, Sudhir},
  title = {The Sacred Fig Architecture: A Living Model for Adaptive Software Systems},
  year = {2025},
  publisher = {GitHub},
  journal = {GitHub repository},
  howpublished = {\url{https://github.com/sanjuoo7live/sacred-fig-architecture}},
  note = {Version 1.0}
}
```

---

## License

This work is licensed under a [Creative Commons Attribution 4.0 International License](http://creativecommons.org/licenses/by/4.0/).

You are free to:
- **Share** — copy and redistribute the material
- **Adapt** — remix, transform, and build upon the material

Under the following terms:
- **Attribution** — You must give appropriate credit to Sudhir Dudeja

---

## Author

**Sudhir Dudeja**  
Independent Researcher, OHOtech Labs  
📧 sanjuoo7live@gmail.com  
📧 prdudejae@gmail.com  
🔗 [GitHub](https://github.com/sanjuoo7live)

---

## Acknowledgments

The Sacred Fig Architecture draws inspiration from:
- Alistair Cockburn's *Hexagonal Architecture* (2005)
- Robert C. Martin's *Clean Architecture* (2017)
- Biological systems theory and feedback control systems
- The resilience of *Ficus religiosa* in adapting to diverse environments

---

**Where Hexagonal taught us to build boundaries,  
FIG teaches us to build balance.**

🌳 🌱 🍃 🌿 🪴
