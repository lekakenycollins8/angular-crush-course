import { Injectable, signal } from '@angular/core';

/**
 * CounterService - A Component-Scoped Service
 * 
 * Key Difference from App-Wide Services:
 * - NO `providedIn: 'root'` - This makes it component-scoped
 * - Each component that provides this service gets its OWN instance
 * - State is NOT shared between different component instances
 * - Service is destroyed when the component is destroyed
 * 
 * Use Cases for Component-Scoped Services:
 * - Form state management for a specific form
 * - Component-specific business logic
 * - Temporary state that shouldn't persist
 * - When you need isolated instances per component
 */
@Injectable()  // No providedIn - this is component-scoped!
export class CounterService {
  // Each component instance gets its own counter
  private count = signal(0);
  private history = signal<string[]>([]);
  
  readonly currentCount = this.count.asReadonly();
  readonly actionHistory = this.history.asReadonly();

  constructor() {
    this.addToHistory('CounterService instance created');
    console.log('🔵 New CounterService instance created');
  }

  increment(): void {
    this.count.update(c => c + 1);
    this.addToHistory(`Incremented to ${this.count()}`);
  }

  decrement(): void {
    this.count.update(c => c - 1);
    this.addToHistory(`Decremented to ${this.count()}`);
  }

  reset(): void {
    this.count.set(0);
    this.addToHistory('Counter reset to 0');
  }

  addValue(value: number): void {
    this.count.update(c => c + value);
    this.addToHistory(`Added ${value}, new value: ${this.count()}`);
  }

  private addToHistory(action: string): void {
    const timestamp = new Date().toLocaleTimeString();
    this.history.update(h => [...h, `[${timestamp}] ${action}`]);
  }

  // This is called when the component is destroyed
  ngOnDestroy(): void {
    console.log('🔴 CounterService instance destroyed');
  }
}
