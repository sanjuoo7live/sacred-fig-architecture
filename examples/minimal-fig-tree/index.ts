// 🌳 Entry Point — Demonstrates the FIG Architecture
import { createTaskSystem } from './canopy/compose';

async function main() {
  // Create the complete system through the Canopy
  const system = createTaskSystem();

  // Run the CLI demonstration
  await system.cli.run();

  // Display feedback analysis from Aerial Roots
  system.feedback.displayReport();
}

main().catch(console.error);
