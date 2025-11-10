// 🌳 Trunk — Outbound Channel (Telemetry Contract)
export interface TelemetryChannel {
  emit(event: string, data?: unknown): void;
  flush?(): Promise<void>;
}
