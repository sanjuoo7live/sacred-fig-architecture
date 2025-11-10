// 🌳 Trunk — Domain Service
import { Task } from '../entities/Task';
import { StorageChannel } from '../channels/StorageChannel';
import { TelemetryChannel } from '../channels/TelemetryChannel';

export class TaskService {
  constructor(
    private readonly storage: StorageChannel,
    private readonly telemetry: TelemetryChannel
  ) {}

  async createTask(title: string): Promise<Task> {
    this.telemetry.emit('task.create.start', { title });
    
    const task = new Task(this.generateId(), title);
    
    try {
      await this.storage.save(`task:${task.id}`, task);
      this.telemetry.emit('task.create.success', { id: task.id });
      return task;
    } catch (error) {
      this.telemetry.emit('task.create.error', { error });
      throw error;
    }
  }

  async getTask(id: string): Promise<Task | undefined> {
    this.telemetry.emit('task.get', { id });
    const data = await this.storage.load(`task:${id}`);
    return data as Task | undefined;
  }

  async completeTask(id: string): Promise<void> {
    this.telemetry.emit('task.complete.start', { id });
    const task = await this.getTask(id);
    
    if (!task) {
      throw new Error(`Task ${id} not found`);
    }
    
    task.complete();
    await this.storage.save(`task:${id}`, task);
    this.telemetry.emit('task.complete.success', { id });
  }

  private generateId(): string {
    return `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}
