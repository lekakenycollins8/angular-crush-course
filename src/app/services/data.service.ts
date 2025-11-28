import { Injectable, signal } from '@angular/core';
import { LoggerService } from './logger.service';

/**
 * DataService - Simulates HTTP requests and data management
 * 
 * Key Concepts Demonstrated:
 * 1. Asynchronous operations with Promises
 * 2. Simulating API calls with delays
 * 3. Loading states and error handling
 * 4. Service methods returning observables/promises
 */

export interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
  date: Date;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private posts = signal<Post[]>([
    {
      id: 1,
      title: 'Getting Started with Angular',
      content: 'Angular is a powerful framework for building web applications...',
      author: 'John Doe',
      date: new Date('2024-01-15')
    },
    {
      id: 2,
      title: 'Understanding Angular Services',
      content: 'Services are a fundamental part of Angular applications...',
      author: 'Jane Smith',
      date: new Date('2024-02-20')
    },
    {
      id: 3,
      title: 'Reactive Programming with Signals',
      content: 'Signals provide a new way to manage reactive state in Angular...',
      author: 'Bob Johnson',
      date: new Date('2024-03-10')
    }
  ]);

  readonly allPosts = this.posts.asReadonly();

  constructor(private logger: LoggerService) {
    this.logger.log('DataService initialized');
  }

  /**
   * Simulates fetching posts from an API
   * Demonstrates async operations and loading states
   */
  async fetchPosts(): Promise<Post[]> {
    this.logger.log('Fetching posts...');
    
    // Simulate network delay
    await this.delay(1000);
    
    this.logger.log(`Fetched ${this.posts().length} posts`);
    return this.posts();
  }

  /**
   * Simulates fetching a single post by ID
   */
  async getPostById(id: number): Promise<Post | undefined> {
    this.logger.log(`Fetching post with id: ${id}`);
    await this.delay(500);
    
    const post = this.posts().find(p => p.id === id);
    if (post) {
      this.logger.log(`Found post: ${post.title}`);
    } else {
      this.logger.error(`Post not found with id: ${id}`);
    }
    return post;
  }

  /**
   * Simulates creating a new post
   */
  async createPost(post: Omit<Post, 'id'>): Promise<Post> {
    this.logger.log(`Creating post: ${post.title}`);
    await this.delay(800);
    
    const newPost: Post = {
      ...post,
      id: Math.max(...this.posts().map(p => p.id), 0) + 1
    };
    
    this.posts.update(posts => [...posts, newPost]);
    this.logger.log(`Post created with id: ${newPost.id}`);
    return newPost;
  }

  /**
   * Simulates deleting a post
   */
  async deletePost(id: number): Promise<boolean> {
    this.logger.log(`Deleting post with id: ${id}`);
    await this.delay(500);
    
    const initialLength = this.posts().length;
    this.posts.update(posts => posts.filter(p => p.id !== id));
    
    const deleted = this.posts().length < initialLength;
    if (deleted) {
      this.logger.log(`Post deleted: ${id}`);
    } else {
      this.logger.error(`Failed to delete post: ${id}`);
    }
    return deleted;
  }

  /**
   * Helper method to simulate network delay
   */
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
