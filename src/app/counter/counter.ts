import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CounterService } from './counter.service';

/**
 * CounterComponent - Demonstrates Component-Scoped Services
 * 
 * Key Points:
 * 1. CounterService is provided in the 'providers' array
 * 2. Each instance of this component gets its OWN CounterService instance
 * 3. The service is destroyed when the component is destroyed
 * 4. Multiple instances of this component will have separate counters
 */
@Component({
  selector: 'app-counter',
  imports: [CommonModule],
  providers: [CounterService],  // This creates a NEW instance for THIS component
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {
  // Inject the component-scoped service
  constructor(public counterService: CounterService) {
    console.log('Counter component created');
  }

  ngOnDestroy(): void {
    console.log('Counter component destroyed');
  }
}
