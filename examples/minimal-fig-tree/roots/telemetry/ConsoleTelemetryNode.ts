// 🪴 Roots — Console Telemetry Implementation
import { TelemetryChannel } from '../../trunk/channels/TelemetryChannel';

export class ConsoleTelemetryNode implements TelemetryChannel {
  private events: Array<{ event: string; data?: unknown; timestamp: number }> = [];

  emit(event: string, data?: unknown): void {
    const timestamp = Date.now();
    this.events.push({ event, data, timestamp });
    console.log(`[Telemetry] ${event}`, data || '');
  }

  async flush(): Promise<void> {
    console.log(`[Telemetry] Flushing ${this.events.length} events`);
    this.events = [];
  }

  // For feedback analysis
  getEvents() {
    return [...this.events];
  }
}
