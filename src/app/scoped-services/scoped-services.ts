import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Counter } from '../counter/counter';
import { UserService } from '../services/user.service';

/**
 * ScopedServicesComponent - Demonstrates the difference between
 * component-scoped and app-wide services
 * 
 * This component shows:
 * 1. Multiple instances of Counter component, each with its own CounterService
 * 2. UserService (app-wide) that is shared across all components
 */
@Component({
  selector: 'app-scoped-services',
  imports: [CommonModule, Counter],
  templateUrl: './scoped-services.html',
  styleUrl: './scoped-services.css',
})
export class ScopedServices {
  // Track how many counter instances we have
  counterInstances = signal<number[]>([1, 2]);
  nextId = 3;

  constructor(public userService: UserService) {}

  addCounter(): void {
    this.counterInstances.update(instances => [...instances, this.nextId++]);
  }

  removeCounter(id: number): void {
    this.counterInstances.update(instances => instances.filter(i => i !== id));
  }
}
