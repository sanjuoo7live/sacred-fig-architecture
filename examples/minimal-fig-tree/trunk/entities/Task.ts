// 🌳 Trunk — Domain Entity
export class Task {
  constructor(
    public readonly id: string,
    public title: string,
    public completed: boolean = false
  ) {}

  complete(): void {
    this.completed = true;
  }

  rename(newTitle: string): void {
    if (!newTitle.trim()) {
      throw new Error('Task title cannot be empty');
    }
    this.title = newTitle;
  }
}
