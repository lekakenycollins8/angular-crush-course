import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LoggerService } from '../services/logger.service';
import { UserService } from '../services/user.service';
import { DataService, Post } from '../services/data.service';

/**
 * ServicesDemoComponent - Demonstrates Angular Services in action
 * 
 * This component shows:
 * 1. How to inject services into components
 * 2. How to use service methods
 * 3. How to react to service state changes using signals
 * 4. How services maintain state across components
 */
@Component({
  selector: 'app-services-demo',
  imports: [CommonModule, FormsModule],
  templateUrl: './services-demo.html',
  styleUrl: './services-demo.css',
})
export class ServicesDemo {
  // Component state
  loginEmail = signal('');
  isLoading = signal(false);
  posts = signal<Post[]>([]);
  selectedPost = signal<Post | null>(null);
  
  // New post form
  newPostTitle = signal('');
  newPostContent = signal('');
  newPostAuthor = signal('');

  /**
   * Constructor Injection - The Angular way
   * Services are injected through the constructor
   * Angular's DI system provides the same instance (singleton) to all components
   */
  constructor(
    public logger: LoggerService,      // Public so we can access in template
    public userService: UserService,   // Public so we can access in template
    private dataService: DataService   // Private - only used in component class
  ) {
    this.logger.log('ServicesDemoComponent initialized');
    this.loadPosts();
  }

  // ============ User Service Methods ============

  handleLogin(): void {
    const email = this.loginEmail();
    if (email) {
      const success = this.userService.login(email);
      if (success) {
        this.loginEmail.set('');
      } else {
        alert('Login failed! Try: john@example.com, jane@example.com, or bob@example.com');
      }
    }
  }

  handleLogout(): void {
    this.userService.logout();
  }

  // ============ Data Service Methods ============

  async loadPosts(): Promise<void> {
    this.isLoading.set(true);
    try {
      const posts = await this.dataService.fetchPosts();
      this.posts.set(posts);
    } catch (error) {
      this.logger.error('Failed to load posts');
    } finally {
      this.isLoading.set(false);
    }
  }

  async viewPost(id: number): Promise<void> {
    this.isLoading.set(true);
    try {
      const post = await this.dataService.getPostById(id);
      this.selectedPost.set(post || null);
    } catch (error) {
      this.logger.error('Failed to load post');
    } finally {
      this.isLoading.set(false);
    }
  }

  async createNewPost(): Promise<void> {
    const title = this.newPostTitle();
    const content = this.newPostContent();
    const author = this.newPostAuthor();

    if (!title || !content || !author) {
      alert('Please fill in all fields');
      return;
    }

    this.isLoading.set(true);
    try {
      await this.dataService.createPost({
        title,
        content,
        author,
        date: new Date()
      });
      
      // Clear form
      this.newPostTitle.set('');
      this.newPostContent.set('');
      this.newPostAuthor.set('');
      
      // Reload posts
      await this.loadPosts();
      alert('Post created successfully!');
    } catch (error) {
      this.logger.error('Failed to create post');
    } finally {
      this.isLoading.set(false);
    }
  }

  async deletePost(id: number): Promise<void> {
    if (!confirm('Are you sure you want to delete this post?')) {
      return;
    }

    this.isLoading.set(true);
    try {
      await this.dataService.deletePost(id);
      await this.loadPosts();
      if (this.selectedPost()?.id === id) {
        this.selectedPost.set(null);
      }
    } catch (error) {
      this.logger.error('Failed to delete post');
    } finally {
      this.isLoading.set(false);
    }
  }

  closePostDetail(): void {
    this.selectedPost.set(null);
  }

  // ============ Logger Service Methods ============

  clearLogs(): void {
    this.logger.clearLogs();
  }
}
