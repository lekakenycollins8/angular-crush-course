import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Faq } from '../components/faq/faq';
import { UserService } from '../services/user.service';
import { LoggerService } from '../services/logger.service';

@Component({
  selector: 'app-home',
  imports: [Faq, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  // Inject services to demonstrate they maintain state across components
  constructor(
    public userService: UserService,
    private logger: LoggerService
  ) {
    this.logger.log('Home component initialized');
  }
}
