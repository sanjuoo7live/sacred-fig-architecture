// 🌿 Branches — CLI Interface
import { TaskService } from '../../trunk/services/TaskService';

export class TaskCLI {
  constructor(private readonly taskService: TaskService) {}

  async run(): Promise<void> {
    console.log('\n🌳 Sacred Fig Architecture — Minimal Task System\n');

    // Create tasks
    console.log('📝 Creating tasks...');
    const task1 = await this.taskService.createTask('Learn Sacred Fig Architecture');
    const task2 = await this.taskService.createTask('Build a FIG-based project');
    const task3 = await this.taskService.createTask('Share FIG with the team');

    console.log('\n✅ Tasks created:');
    console.log(`  - ${task1.title} (${task1.id})`);
    console.log(`  - ${task2.title} (${task2.id})`);
    console.log(`  - ${task3.title} (${task3.id})`);

    // Complete first task
    console.log('\n🎯 Completing first task...');
    await this.taskService.completeTask(task1.id);

    // Retrieve and display
    const completedTask = await this.taskService.getTask(task1.id);
    console.log(`  ✓ ${completedTask?.title} — Status: ${completedTask?.completed ? 'DONE' : 'PENDING'}`);

    console.log('\n🌱 FIG Demo Complete!\n');
  }
}
