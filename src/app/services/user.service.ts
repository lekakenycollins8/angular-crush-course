import { Injectable, signal, computed } from '@angular/core';
import { LoggerService } from './logger.service';

/**
 * UserService - Manages user data and state
 * 
 * Key Concepts Demonstrated:
 * 1. Service dependency injection (LoggerService injected into constructor)
 * 2. Using signals for reactive state management
 * 3. Computed signals for derived state
 * 4. Services as a single source of truth for data
 */

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  // Signals for reactive state management
  private currentUser = signal<User | null>(null);
  private users = signal<User[]>([
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User' },
  ]);

  // Computed signals - automatically update when dependencies change
  readonly currentUserName = computed(() => 
    this.currentUser()?.name ?? 'Guest'
  );

  readonly isLoggedIn = computed(() => 
    this.currentUser() !== null
  );

  readonly userCount = computed(() => 
    this.users().length
  );

  // Expose read-only signals
  readonly user = this.currentUser.asReadonly();
  readonly allUsers = this.users.asReadonly();

  constructor(private logger: LoggerService) {
    this.logger.log('UserService initialized');
  }

  login(email: string): boolean {
    const user = this.users().find(u => u.email === email);
    if (user) {
      this.currentUser.set(user);
      this.logger.log(`User logged in: ${user.name}`);
      return true;
    }
    this.logger.error(`Login failed for email: ${email}`);
    return false;
  }

  logout(): void {
    const userName = this.currentUser()?.name;
    this.currentUser.set(null);
    this.logger.log(`User logged out: ${userName}`);
  }

  addUser(user: User): void {
    this.users.update(users => [...users, user]);
    this.logger.log(`User added: ${user.name}`);
  }

  removeUser(id: number): void {
    const user = this.users().find(u => u.id === id);
    this.users.update(users => users.filter(u => u.id !== id));
    this.logger.log(`User removed: ${user?.name}`);
  }

  getUserById(id: number): User | undefined {
    return this.users().find(u => u.id === id);
  }
}
