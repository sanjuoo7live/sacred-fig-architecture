# 🌳 Sacred Fig Architecture — Visual Reference

This directory contains the core architectural diagrams that visualize the Sacred Fig Architecture's structure, flows, and feedback mechanisms.

---

## Diagram Overview

### 1. Sacred Fig Overview (`sacred-fig-overview.png`)

![Sacred Fig Overview](./sacred-fig-overview.png)

**Purpose:** Shows the complete layered anatomy of a FIG system.

**Key Elements:**
- **🌳 Trunk** (yellow/gold) — Domain Core at the center
- **🪴 Roots** (red/brown) — Infrastructure nodes at the bottom
- **🌿 Branches** (blue/cyan) — UI/API interfaces at the top
- **🍃 Canopy** (purple/magenta) — Composition and policy layer
- **🌱 Aerial Roots** (green/teal) — Feedback and telemetry surrounding the system

**What it demonstrates:**
- The spatial relationship between layers
- How information flows upward through channels
- How feedback circulates through the aerial roots
- The self-regulating nature of the architecture

**Best used for:**
- Explaining FIG to new team members
- Architectural presentations
- Documentation header images
- Conference talks on adaptive systems

---

### 2. Dependency Inversion Flow (`dependency-inversion-flow.png`)

![Dependency Inversion Flow](./dependency-inversion-flow.png)

**Purpose:** Illustrates the principle of dependency inversion and the closed feedback loop.

**Key Elements:**
- **Inbound Channels** — How Branches communicate with the Trunk
- **Outbound Channels** — How Trunk requests infrastructure services from Roots
- **Telemetry Flow** — Data collection from Roots to Aerial Roots
- **Adaptive Feedback** — Policy updates from Aerial Roots back to Canopy
- **Read Models** — Domain data returned to the UI

**What it demonstrates:**
- The unidirectional dependency rule (all layers depend inward on Trunk)
- How channels enable loose coupling
- The complete request-response-feedback cycle
- Runtime adaptation without breaking domain purity

**Best used for:**
- Deep-dive technical discussions
- Understanding the channel pattern
- Explaining how feedback works without violating invariants
- Debugging architectural violations

---

### 3. Aerial Feedback Loop *(Sequence Diagram)*

**Purpose:** A temporal view of how telemetry and adaptation work in real-time.

**Sequence Flow:**
1. **Domain** emits performance/error metrics during execution
2. **Telemetry Node** (Root) captures and forwards raw signals
3. **Aerial Roots** aggregate and analyze telemetry data
4. **Canopy** receives adaptive configuration suggestions
5. **Domain** gets updated thresholds/toggles for next execution
6. **UI** experiences improved responsiveness
7. **Cycle repeats** with new user signals

**What it demonstrates:**
- Time-based interaction between layers
- How the system "learns" from its own behavior
- The self-tuning mechanism in action
- Why FIG systems are called "self-aware"

**Best used for:**
- Understanding runtime behavior
- Explaining adaptive policies
- Troubleshooting performance issues
- Demonstrating observability benefits

**Note:** This diagram is best rendered as a Mermaid sequence diagram. See the implementation in `examples/` for an interactive version.

---

## Using These Diagrams

### In Documentation
```markdown
![FIG Architecture](./fig-diagrams/sacred-fig-overview.png)
```

### In Presentations
- Use **sacred-fig-overview.png** as an opening slide
- Follow with **dependency-inversion-flow.png** for technical depth
- Show the sequence diagram when discussing real-time adaptation

### In Code Reviews
Reference these diagrams when discussing:
- Layer boundary violations
- Improper channel usage
- Missing telemetry
- Adaptive policy design

---

## Color Legend

| Color | Layer | Hex Code |
|-------|-------|----------|
| 🟡 Gold | Trunk (Domain) | `#9e993a` |
| 🔴 Red | Roots (Infrastructure) | `#982929` |
| 🔵 Cyan | Branches (UI/API) | `#156982` |
| 🟣 Magenta | Canopy (Composition) | `#822c46` |
| 🟢 Teal | Aerial Roots (Feedback) | `#1d3c36` |

These colors are consistent across all FIG diagrams for easy layer identification.

---

## Creating Your Own FIG Diagrams

### Recommended Tools
- **Excalidraw** — Hand-drawn style, great for conceptual diagrams
- **Mermaid** — Code-based, perfect for technical flows
- **draw.io** — Structured diagrams with precise layouts
- **Whimsical** — Clean, modern aesthetic for presentations

### Guidelines
1. **Use the layer colors** consistently
2. **Show directional flow** with arrows
3. **Label channels** explicitly
4. **Include the feedback loop** to show FIG's unique feature
5. **Add legends** for clarity

### Template
```mermaid
graph TD
    subgraph Branches["🌿 Branches"]
        B[UI Component]
    end
    
    subgraph Canopy["🍃 Canopy"]
        C[Service Composition]
    end
    
    subgraph Trunk["🌳 Trunk"]
        T[Domain Logic]
    end
    
    subgraph Roots["🪴 Roots"]
        R[Storage Node]
    end
    
    B -->|Inbound Channel| T
    T -->|Outbound Channel| R
    R -->|Telemetry| A
    
    subgraph Aerial["🌱 Aerial Roots"]
        A[Feedback Processor]
    end
    
    A -->|Adaptive Config| C
    C --> T
```

---

## Updates and Versions

As the Sacred Fig Architecture evolves, these diagrams will be updated to reflect:
- New layer subdivisions
- Additional channel types
- Enhanced feedback mechanisms
- Real-world implementation patterns

**Current Version:** 1.0 (November 2025)

---

## License

These diagrams are part of the Sacred Fig Architecture project and are licensed under [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/).

You are free to:
- Use them in presentations
- Include them in documentation
- Modify them for your own FIG implementations

**Attribution:** Please credit "Sanju Dudeja — Sacred Fig Architecture" when sharing.

---

**Questions or suggestions for improving these diagrams?**  
Open an issue in the repository!
