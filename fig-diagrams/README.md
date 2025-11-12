# 🌳 Sacred Fig Architecture — Visual Reference

This directory contains the core architectural diagrams that visualize the Sacred Fig Architecture's structure, flows, and feedback mechanisms.

---

## Diagram Overview

### 1. Sacred Fig Overview

**Purpose:** Shows the complete layered anatomy of a FIG system.

```mermaid
graph TD

    subgraph BRANCHES["🌿 Branches — UI/API Interfaces"]
        B1["UI Components (React, CLI, HTTP)"]
        B2["State Bindings / Commands"]
    end

    subgraph CANOPY["🍃 Canopy — Composition & Configuration"]
        C1["Service Composition (compose.ts)"]
        C2["Adaptive Policy & Config Guards"]
    end

    subgraph TRUNK["🌳 Trunk — Domain Core"]
        T1["Entities / Value Objects"]
        T2["Domain Services (Use Cases)"]
        T3["Channels (Inbound / Outbound)"]
    end

    subgraph ROOTS["🪴 Roots — Infrastructure Adapters"]
        R1["Storage Node"]
        R2["Worker Node"]
        R3["Telemetry Node"]
        R4["Canvas / Cache Nodes"]
    end

    subgraph AERIAL["🌱 Aerial Roots — Feedback & Telemetry"]
        A1["Telemetry Collection"]
        A2["Feedback Processing"]
        A3["Adaptive State (self-tuning)"]
    end

    %% Flow Connections
    B1 --> C1
    B2 --> T3
    C1 --> T2
    T2 --> R1
    T2 --> R2
    R3 --> A1
    A2 --> C2
    C2 --> C1

    style BRANCHES fill:#156982ff,stroke:#6bb3b3,stroke-width:1px
    style CANOPY fill:#822c46ff,stroke:#96bb66,stroke-width:1px
    style TRUNK fill:#9e993aff,stroke:#bba255,stroke-width:1px
    style ROOTS fill:#982929ff,stroke:#8a674b,stroke-width:1px
    style AERIAL fill:#1d3c36ff,stroke:#4b8a6d,stroke-width:1px
```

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
- The living hierarchy of FIG where information moves upward through channels and returns as adaptation

**Best used for:**
- Explaining FIG to new team members
- Architectural presentations
- Documentation header images
- Conference talks on adaptive systems

---

### 2. Dependency Inversion Flow

**Purpose:** Illustrates the principle of dependency inversion and the closed feedback loop.

```mermaid
flowchart LR
    BR[Branches] -->|Inbound Channel| TR[Trunk]
    TR -->|Outbound Channel| RO[Roots]
    RO -->|Telemetry & Data| TR
    TR -->|Read Models| BR

    subgraph Policy[🍃 Canopy]
        CP1[Dependency Injection]
        CP2[Adaptive Config]
    end

    subgraph Feedback[🌱 Aerial Roots]
        FD1[Telemetry Capture]
        FD2[Runtime Adaptation]
    end

    FD1 --> FD2 --> CP2
    CP1 --> TR

    style BR fill:#156982ff,stroke:#4477aa
    style TR fill:#9e993aff,stroke:#c28f00
    style RO fill:#982929ff,stroke:#a66a4b
    style Policy fill:#822c46ff,stroke:#6ab04c
    style Feedback fill:#1d3c36ff,stroke:#27ae60
```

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
- The *dependency inversion* principle visualized as a closed loop where the domain depends on contracts, not implementations — yet still adapts dynamically via *Aerial feedback*

**Best used for:**
- Deep-dive technical discussions
- Understanding the channel pattern
- Explaining how feedback works without violating invariants
- Debugging architectural violations

---

### 3. Aerial Feedback Loop *(Sequence Diagram)*

**Purpose:** A temporal view of how telemetry and adaptation work in real-time.

```mermaid
sequenceDiagram
    participant Domain as 🌳 Trunk (Domain Core)
    participant Telemetry as 🪴 Root: Telemetry Node
    participant Aerial as 🌱 Aerial Roots
    participant Canopy as 🍃 Canopy (Adaptive Policy)
    participant UI as 🌿 Branch (User Interface)

    Domain->>Telemetry: Emit performance / error metrics
    Telemetry-->>Aerial: Forward raw signals
    Aerial->>Aerial: Aggregate & analyze telemetry
    Aerial-->>Canopy: Suggest adaptive config
    Canopy->>Domain: Update thresholds / toggles
    Domain-->>UI: Improved responsiveness / stability
    UI->>Telemetry: New user signals (feedback)

    Note over Aerial,Canopy: Closed feedback loop ensures self-regulation
```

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
- The closed feedback loop that ensures self-regulation

**Best used for:**
- Understanding runtime behavior
- Explaining adaptive policies
- Troubleshooting performance issues
- Demonstrating observability benefits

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

**Attribution:** Please credit "Sudhir Dudeja — Sacred Fig Architecture" when sharing.

---

**Questions or suggestions for improving these diagrams?**  
Open an issue in the repository!
