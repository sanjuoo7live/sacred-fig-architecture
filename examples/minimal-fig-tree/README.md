# Minimal FIG Tree Example

This is the smallest possible implementation of the Sacred Fig Architecture, demonstrating all five layers in a simple task management system.

## Structure

```
minimal-fig-tree/
├── trunk/              # 🌳 Domain Core
│   ├── entities/
│   │   └── Task.ts
│   ├── services/
│   │   └── TaskService.ts
│   └── channels/
│       ├── StorageChannel.ts
│       └── TelemetryChannel.ts
├── roots/              # 🪴 Infrastructure
│   ├── storage/
│   │   └── LocalStorageNode.ts
│   └── telemetry/
│       └── ConsoleTelemetryNode.ts
├── branches/           # 🌿 UI/API
│   └── cli/
│       └── TaskCLI.ts
├── canopy/             # 🍃 Composition
│   └── compose.ts
└── aerial/             # 🌱 Feedback
    └── feedback.ts
```

## Quick Start

```bash
npm install
npm run demo
```

This will:
1. Create a task through the CLI
2. Store it via the Storage Root
3. Emit telemetry to the Aerial layer
4. Display feedback metrics

## Layer Breakdown

### 🌳 Trunk (Domain Core)

**Task Entity** — Pure domain object
```typescript
export class Task {
  constructor(
    public id: string,
    public title: string,
    public completed: boolean = false
  ) {}
}
```

**TaskService** — Domain logic with channel dependencies
```typescript
export class TaskService {
  constructor(
    private storage: StorageChannel,
    private telemetry: TelemetryChannel
  ) {}
  
  async createTask(title: string): Promise<Task> {
    this.telemetry.emit('task.create.start', { title });
    const task = new Task(generateId(), title);
    await this.storage.save('tasks', task);
    this.telemetry.emit('task.create.success', { id: task.id });
    return task;
  }
}
```

**Key Point:** Notice the service knows nothing about *how* storage works or *where* telemetry goes. It only depends on abstractions.

---

### 🪴 Roots (Infrastructure)

**LocalStorageNode** — Concrete implementation of StorageChannel
```typescript
export class LocalStorageNode implements StorageChannel {
  private data = new Map<string, unknown>();
  
  async save(key: string, value: unknown): Promise<void> {
    this.data.set(key, value);
  }
  
  async load(key: string): Promise<unknown> {
    return this.data.get(key);
  }
}
```

**ConsoleTelemetryNode** — Simple telemetry implementation
```typescript
export class ConsoleTelemetryNode implements TelemetryChannel {
  emit(event: string, data: unknown): void {
    console.log(`[Telemetry] ${event}`, data);
  }
}
```

**Key Point:** These are replaceable. You could swap LocalStorage for Redis or IndexedDB without touching the Trunk.

---

### 🌿 Branches (UI/CLI)

**TaskCLI** — User-facing interface
```typescript
export class TaskCLI {
  constructor(private taskService: TaskService) {}
  
  async run() {
    console.log('Creating a task...');
    const task = await this.taskService.createTask('Learn FIG');
    console.log('Task created:', task);
  }
}
```

**Key Point:** The CLI doesn't know about Roots. It only talks to the Trunk via the injected service.

---

### 🍃 Canopy (Composition)

**compose.ts** — Wiring everything together
```typescript
export function createTaskSystem() {
  // 1. Create Root nodes
  const storage = new LocalStorageNode();
  const telemetry = new ConsoleTelemetryNode();
  
  // 2. Inject into Trunk
  const taskService = new TaskService(storage, telemetry);
  
  // 3. Wire to Branches
  const cli = new TaskCLI(taskService);
  
  return { cli, taskService };
}
```

**Key Point:** This is the only place that knows about concrete implementations. Change wiring here, nowhere else.

---

### 🌱 Aerial Roots (Feedback)

**feedback.ts** — Telemetry aggregation
```typescript
export class FeedbackProcessor {
  private metrics: Array<{ event: string; timestamp: number }> = [];
  
  track(event: string) {
    this.metrics.push({ event, timestamp: Date.now() });
  }
  
  analyze() {
    console.log('Total events:', this.metrics.length);
    console.log('Events per second:', this.calculateRate());
  }
  
  private calculateRate() {
    if (this.metrics.length < 2) return 0;
    const first = this.metrics[0].timestamp;
    const last = this.metrics[this.metrics.length - 1].timestamp;
    return this.metrics.length / ((last - first) / 1000);
  }
}
```

**Key Point:** This layer observes but doesn't interfere. It could trigger adaptive policies in the Canopy based on what it sees.

---

## Running the Example

```bash
node dist/index.js
```

**Expected Output:**
```
Creating a task...
[Telemetry] task.create.start { title: 'Learn FIG' }
[Telemetry] task.create.success { id: 'abc123' }
Task created: Task { id: 'abc123', title: 'Learn FIG', completed: false }

[Feedback Analysis]
Total events: 2
Events per second: 0.5
```

## Key Takeaways

### ✅ Dependency Inversion in Action
The Trunk depends on `StorageChannel` (abstraction), not `LocalStorageNode` (concrete).

### ✅ Separation of Concerns
- Domain logic is in Trunk
- Infrastructure is in Roots
- UI is in Branches
- Wiring is in Canopy
- Observation is in Aerial

### ✅ Easy to Test
You can mock `StorageChannel` and `TelemetryChannel` to test `TaskService` in complete isolation.

### ✅ Easy to Swap
Want to use a database instead of in-memory storage? Replace `LocalStorageNode` in the Canopy. Nothing else changes.

---

## Extending This Example

### Add a REST API Branch
```typescript
// branches/api/TaskAPI.ts
export class TaskAPI {
  constructor(private taskService: TaskService) {}
  
  @Get('/tasks')
  async getTasks() {
    return this.taskService.getAllTasks();
  }
}
```

### Add a Database Root
```typescript
// roots/storage/PostgresNode.ts
export class PostgresNode implements StorageChannel {
  async save(key: string, value: unknown) {
    await db.query('INSERT INTO tasks ...', value);
  }
}
```

### Add Adaptive Policy
```typescript
// canopy/adaptivePolicy.ts
if (feedback.getErrorRate() > 0.1) {
  config.enableFallbackStorage = true;
}
```

---

## Invariants Demonstrated

| Invariant | How It's Enforced |
|-----------|-------------------|
| Trunk purity | TaskService has no imports from Roots/Branches |
| Channel boundaries | All Trunk↔Root communication via interfaces |
| Logic-free Canopy | compose.ts only wires, no business logic |
| Telemetry present | Every operation emits events |

---

## Next Steps

1. Read the [full whitepaper](../../whitepaper/sacred-fig-whitepaper.md)
2. Study the [visual diagrams](../../fig-diagrams/)
3. Try modifying this example
4. Build your own FIG tree!

---

**This minimal example proves that FIG is not complex—it's structured.**

The architecture naturally emerges from asking one question:  
*"What if my system could observe and adapt to itself?"*
