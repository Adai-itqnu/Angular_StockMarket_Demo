import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { UserService } from '../services/UserService';
import { Observable, Subscription } from 'rxjs';

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navigation.html',
  styleUrls: ['./navigation.css'],
})
export class Navigation implements OnInit {
  isLoggedIn = false;
  currentUser: any = null;

  constructor(private userService: UserService, private router: Router) {}

  ngOnInit(): void {
    this.userService.initializeAuth();

    // Subscribe to user changes
    this.userService.getCurrentUser().subscribe((user) => {
      this.currentUser = user;
      this.isLoggedIn = user !== null;
    });
  }

  logout(): void {
    this.userService.logout();
    this.router.navigate(['/login']);
  }

  getUsername(): string {
    if (this.currentUser) {
      return this.currentUser.username;
    }
    return '';
  }
}
