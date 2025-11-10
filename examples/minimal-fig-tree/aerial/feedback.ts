// 🌱 Aerial Roots — Feedback & Telemetry Analysis
export class FeedbackProcessor {
  private metrics: Array<{ event: string; timestamp: number }> = [];

  /**
   * Track telemetry events for analysis
   */
  track(event: string): void {
    this.metrics.push({ 
      event, 
      timestamp: Date.now() 
    });
  }

  /**
   * Analyze collected metrics and provide insights
   */
  analyze(): FeedbackReport {
    const totalEvents = this.metrics.length;
    const rate = this.calculateEventsPerSecond();
    const breakdown = this.getEventBreakdown();

    return {
      totalEvents,
      eventsPerSecond: rate,
      breakdown,
      recommendations: this.generateRecommendations(breakdown)
    };
  }

  /**
   * Generate adaptive policy recommendations based on observed behavior
   */
  private generateRecommendations(breakdown: Record<string, number>): string[] {
    const recommendations: string[] = [];
    
    const errors = Object.entries(breakdown)
      .filter(([key]) => key.includes('error'))
      .reduce((sum, [, count]) => sum + count, 0);
    
    if (errors > breakdown['task.create.success'] * 0.1) {
      recommendations.push('High error rate detected — consider enabling retry logic');
    }
    
    if (breakdown['task.create.success'] > 100) {
      recommendations.push('High task creation rate — consider caching optimization');
    }

    return recommendations;
  }

  private calculateEventsPerSecond(): number {
    if (this.metrics.length < 2) return 0;
    
    const first = this.metrics[0].timestamp;
    const last = this.metrics[this.metrics.length - 1].timestamp;
    const durationSeconds = (last - first) / 1000;
    
    return durationSeconds > 0 
      ? this.metrics.length / durationSeconds 
      : 0;
  }

  private getEventBreakdown(): Record<string, number> {
    return this.metrics.reduce((acc, { event }) => {
      acc[event] = (acc[event] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
  }

  /**
   * Display feedback analysis
   */
  displayReport(): void {
    const report = this.analyze();
    
    console.log('\n📊 Aerial Roots — Feedback Analysis\n');
    console.log(`Total Events: ${report.totalEvents}`);
    console.log(`Events/Second: ${report.eventsPerSecond.toFixed(2)}`);
    
    console.log('\nEvent Breakdown:');
    Object.entries(report.breakdown).forEach(([event, count]) => {
      console.log(`  ${event}: ${count}`);
    });
    
    if (report.recommendations.length > 0) {
      console.log('\n💡 Recommendations:');
      report.recommendations.forEach(rec => {
        console.log(`  • ${rec}`);
      });
    }
    
    console.log();
  }

  /**
   * Reset metrics (for testing or periodic refresh)
   */
  reset(): void {
    this.metrics = [];
  }
}

export interface FeedbackReport {
  totalEvents: number;
  eventsPerSecond: number;
  breakdown: Record<string, number>;
  recommendations: string[];
}
