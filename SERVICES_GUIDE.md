# Angular Services - Comprehensive Guide

## What Are Angular Services?

Services are a fundamental part of Angular applications. They are **singleton classes** that provide shared functionality, data, and business logic across your application. Services help you organize your code by separating concerns - keeping components focused on the view while services handle data and logic.

## Key Concepts

### 1. Dependency Injection (DI)

Angular uses a powerful dependency injection system. Instead of creating service instances manually, you declare them in your component's constructor, and Angular provides them automatically.

```typescript
constructor(private userService: UserService) {
  // Angular automatically creates/provides the UserService instance
}
```

### 2. Singleton Pattern

Services decorated with `@Injectable({ providedIn: 'root' })` are created **once** and shared across the entire application. This means:
- All components get the same service instance
- State is maintained across component navigation
- Changes in one component are reflected everywhere

### 3. Separation of Concerns

**Components** should focus on:
- Rendering the view
- Handling user interactions
- Delegating business logic to services

**Services** should handle:
- Business logic
- Data management
- API calls
- Shared utilities

## Service Types in This Project

### 1. LoggerService (`logger.service.ts`)

**Purpose:** Centralized logging utility

**Key Features:**
- Simple logging methods (`log()`, `error()`)
- Maintains log history
- Can be easily replaced with a more sophisticated logging solution

**Usage Example:**
```typescript
constructor(private logger: LoggerService) {
  this.logger.log('Component initialized');
}
```

**Why It's Useful:**
- Consistent logging across the app
- Easy to add features like log levels, remote logging, etc.
- Can be mocked for testing

### 2. UserService (`user.service.ts`)

**Purpose:** User authentication and state management

**Key Features:**
- Manages current user state using signals
- Provides computed values (isLoggedIn, currentUserName)
- Handles login/logout operations
- Manages user list

**Usage Example:**
```typescript
constructor(public userService: UserService) {}

login() {
  this.userService.login('john@example.com');
}

// In template
{{ userService.currentUserName() }}
```

**Why It's Useful:**
- Single source of truth for user data
- State persists across navigation
- Reactive updates using signals

### 3. DataService (`data.service.ts`)

**Purpose:** Simulates API calls and data management

**Key Features:**
- Async operations (simulates network delays)
- CRUD operations for blog posts
- Demonstrates Promise-based async patterns
- Shows loading states

**Usage Example:**
```typescript
constructor(private dataService: DataService) {}

async loadPosts() {
  const posts = await this.dataService.fetchPosts();
  this.posts.set(posts);
}
```

**Why It's Useful:**
- Separates data fetching from components
- Easy to replace with real HTTP calls
- Centralized data management

## How Services Work Together

Services can depend on other services! Notice how `UserService` and `DataService` both inject `LoggerService`:

```typescript
@Injectable({ providedIn: 'root' })
export class UserService {
  constructor(private logger: LoggerService) {
    // UserService uses LoggerService
  }
}
```

This creates a **service hierarchy** where services can build on each other.

## Service Lifecycle

1. **Creation:** Services are created when first injected (lazy initialization)
2. **Lifetime:** They live for the entire application lifetime
3. **Destruction:** Destroyed when the application closes

## Using Signals in Services

Modern Angular uses **signals** for reactive state management:

```typescript
private currentUser = signal<User | null>(null);

// Computed signals automatically update
readonly isLoggedIn = computed(() => this.currentUser() !== null);

// Expose read-only version
readonly user = this.currentUser.asReadonly();
```

**Benefits:**
- Fine-grained reactivity
- Better performance
- Simpler than RxJS for many use cases
- Automatic change detection

## Best Practices

### ✅ DO:
- Use services for business logic
- Keep services focused (single responsibility)
- Use `providedIn: 'root'` for app-wide services
- Inject dependencies through constructor
- Use signals for reactive state
- Add TypeScript types to service methods

### ❌ DON'T:
- Put business logic in components
- Create service instances manually (`new UserService()`)
- Make services depend on components
- Store view-specific logic in services

## Testing Services

Services are easy to test because they're just TypeScript classes:

```typescript
describe('UserService', () => {
  let service: UserService;
  
  beforeEach(() => {
    const loggerSpy = jasmine.createSpyObj('LoggerService', ['log']);
    service = new UserService(loggerSpy);
  });
  
  it('should login user', () => {
    const result = service.login('john@example.com');
    expect(result).toBe(true);
    expect(service.isLoggedIn()).toBe(true);
  });
});
```

## Real-World Use Cases

### API Service
```typescript
@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}
  
  getUsers() {
    return this.http.get<User[]>('/api/users');
  }
}
```

### Authentication Service
```typescript
@Injectable({ providedIn: 'root' })
export class AuthService {
  private token = signal<string | null>(null);
  
  login(credentials: Credentials) {
    // Call API, store token
  }
  
  isAuthenticated() {
    return this.token() !== null;
  }
}
```

### State Management Service
```typescript
@Injectable({ providedIn: 'root' })
export class CartService {
  private items = signal<CartItem[]>([]);
  
  readonly total = computed(() => 
    this.items().reduce((sum, item) => sum + item.price, 0)
  );
  
  addItem(item: CartItem) {
    this.items.update(items => [...items, item]);
  }
}
```

## Component-Scoped Services

Not all services need to be singletons! You can create **component-scoped services** that are unique to each component instance.

### How to Create a Component-Scoped Service

```typescript
// NO providedIn - this makes it component-scoped
@Injectable()
export class CounterService {
  private count = signal(0);
  // Each component instance gets its own counter
}

// Provide it in the component
@Component({
  providers: [CounterService],  // Creates new instance per component
  // ...
})
export class MyComponent {
  constructor(private counter: CounterService) {}
}
```

### Key Differences

| Feature | App-Wide (Singleton) | Component-Scoped |
|---------|---------------------|------------------|
| Decorator | `@Injectable({ providedIn: 'root' })` | `@Injectable()` |
| Provided in | Root injector | Component's `providers` array |
| Instances | One for entire app | One per component instance |
| State | Shared everywhere | Isolated per component |
| Lifecycle | Lives for app lifetime | Destroyed with component |

### When to Use Component-Scoped Services

- **Form state management** - Each form instance needs its own state
- **Component-specific logic** - Logic that only applies to one component
- **Temporary state** - State that shouldn't persist across navigation
- **Isolated instances** - When you need multiple independent instances
- **Dialog/Modal services** - Each dialog needs its own service instance

## Try It Yourself

1. Navigate to `/services` to see app-wide services in action
2. Navigate to `/scoped-services` to see component-scoped services
3. Login with `john@example.com` and navigate between pages - notice the state persists!
4. Add multiple counter instances and see how each has its own state
5. Open the browser console to see service lifecycle logs
6. Try creating your own service!

## Exercise Ideas

1. **Create a ThemeService** - Toggle between light/dark themes
2. **Create a NotificationService** - Show toast messages
3. **Create a CartService** - Manage shopping cart items
4. **Create a SearchService** - Implement search functionality with debouncing

## Additional Resources

- [Angular Official Docs - Services](https://angular.dev/guide/di)
- [Angular Signals Guide](https://angular.dev/guide/signals)
- [Dependency Injection in Depth](https://angular.dev/guide/di/dependency-injection)

---

**Remember:** Services are the backbone of Angular applications. Master them, and you'll write cleaner, more maintainable code!
