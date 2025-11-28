import { Injectable } from '@angular/core';

/**
 * LoggerService - A simple logging service
 * 
 * Key Concepts Demonstrated:
 * 1. @Injectable decorator makes this class available for dependency injection
 * 2. providedIn: 'root' creates a singleton instance across the entire app
 * 3. Services are used to share logic and data between components
 */
@Injectable({
  providedIn: 'root'
})
export class LoggerService {
  private logs: string[] = [];

  constructor() {
    this.log('LoggerService initialized');
  }

  log(message: string): void {
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] ${message}`;
    this.logs.push(logEntry);
    console.log(logEntry);
  }

  error(message: string): void {
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] ERROR: ${message}`;
    this.logs.push(logEntry);
    console.error(logEntry);
  }

  getLogs(): string[] {
    return [...this.logs];
  }

  clearLogs(): void {
    this.logs = [];
    this.log('Logs cleared');
  }
}
