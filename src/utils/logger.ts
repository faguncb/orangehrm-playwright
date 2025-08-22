export class Logger {
  static step(message: string): void {
    console.log(`STEP: ${message}`);
  }

  static info(message: string): void {
    console.log(`INFO: ${message}`);
  }

  static action(message: string): void {
    console.log(`ACTION: ${message}`);
  }

  static assert(message: string): void {
    console.log(`ASSERT: ${message}`);
  }

  static error(message: string, error?: unknown): void {
    console.error(`ERROR: ${message}`);
    if (error) {
      console.error(error);
    }
  }
}

