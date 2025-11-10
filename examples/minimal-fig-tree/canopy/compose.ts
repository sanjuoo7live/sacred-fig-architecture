// 🍃 Canopy — Service Composition & Dependency Injection
import { TaskService } from '../trunk/services/TaskService';
import { TaskCLI } from '../branches/cli/TaskCLI';
import { LocalStorageNode } from '../roots/storage/LocalStorageNode';
import { ConsoleTelemetryNode } from '../roots/telemetry/ConsoleTelemetryNode';
import { FeedbackProcessor } from '../aerial/feedback';

/**
 * The Canopy is where all layers come together.
 * This is the ONLY place that knows about concrete implementations.
 * 
 * Changing infrastructure? Edit here.
 * Swapping UI? Edit here.
 * Everything else remains untouched.
 */
export function createTaskSystem() {
  // 1️⃣ Initialize Infrastructure (Roots)
  const storage = new LocalStorageNode();
  const telemetry = new ConsoleTelemetryNode();

  // 2️⃣ Wire Domain Logic (Trunk)
  const taskService = new TaskService(storage, telemetry);

  // 3️⃣ Connect User Interface (Branches)
  const cli = new TaskCLI(taskService);

  // 4️⃣ Setup Feedback Loop (Aerial Roots)
  const feedback = new FeedbackProcessor();
  
  // Bridge telemetry to feedback (could be done via observer pattern in production)
  const originalEmit = telemetry.emit.bind(telemetry);
  telemetry.emit = (event: string, data?: unknown) => {
    originalEmit(event, data);
    feedback.track(event);
  };

  return {
    cli,
    taskService,
    feedback,
    // Expose for testing/debugging
    _internal: {
      storage,
      telemetry
    }
  };
}

/**
 * Adaptive Policy Example (Advanced)
 * 
 * In a real FIG system, the Canopy would:
 * - Monitor feedback metrics
 * - Adjust configuration dynamically
 * - Switch implementations based on environment
 */
export function createAdaptiveTaskSystem(config: { useCloud?: boolean } = {}) {
  // This is where you'd swap implementations based on config or runtime conditions
  const storage = config.useCloud 
    ? new LocalStorageNode() // In real app: CloudStorageNode
    : new LocalStorageNode();

  const telemetry = new ConsoleTelemetryNode(); // Could swap for AnalyticsTelemetryNode

  const taskService = new TaskService(storage, telemetry);
  const cli = new TaskCLI(taskService);
  const feedback = new FeedbackProcessor();

  return { cli, taskService, feedback };
}
