import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { User } from '../models/User';
import { HttpService } from './http-service';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private currentUser$ = new BehaviorSubject<User | null>(null);
  private users$ = new BehaviorSubject<User[]>([]);

  constructor(private httpService: HttpService) {
    this.initializeAuth();
    this.loadUsers();
  }

  private loadUsers(): void {
    this.httpService.getUsers().subscribe((users) => {
      this.users$.next(users);
    });
  }

  // User management methods
  getUsers(): Observable<User[]> {
    return this.users$.asObservable();
  }

  getUserById(id: number): Observable<User> {
    return this.httpService.getUserById(id);
  }

  createUser(user: Partial<User>): Observable<User> {
    return this.httpService.createUser(user).pipe(
      tap((newUser) => {
        const currentUsers = this.users$.value;
        this.users$.next([...currentUsers, newUser]);
      })
    );
  }

  updateUser(id: number, user: Partial<User>): Observable<User> {
    return this.httpService.updateUser(id, user).pipe(
      tap((updatedUser) => {
        const currentUsers = this.users$.value;
        const index = currentUsers.findIndex((u) => u.id === id);
        if (index !== -1) {
          currentUsers[index] = updatedUser;
          this.users$.next([...currentUsers]);
        }
      })
    );
  }

  deleteUser(id: number): Observable<void> {
    return this.httpService.deleteUser(id).pipe(
      tap(() => {
        const currentUsers = this.users$.value;
        this.users$.next(currentUsers.filter((u) => u.id !== id));
      })
    );
  }

  // Authentication methods
  getCurrentUser(): Observable<User | null> {
    return this.currentUser$.asObservable();
  }

  login(username: string, password: string): Observable<boolean> {
    return this.httpService.checkCredentials(username, password).pipe(
      map((users) => {
        if (users && users.length > 0) {
          const user = users[0];
          const { password: _, ...userWithoutPassword } = user;
          this.setCurrentUser(userWithoutPassword as User);
          return true;
        }
        return false;
      })
    );
  }

  register(user: Partial<User>): Observable<boolean> {
    return new Observable<boolean>((observer) => {
      this.httpService.checkUsernameExists(user.username as string).subscribe((users) => {
        if (users && users.length > 0) {
          observer.next(false); // Username already exists
          observer.complete();
        } else {
          this.createUser(user).subscribe((createdUser) => {
            if (createdUser && createdUser.id) {
              observer.next(true);
            } else {
              observer.next(false);
            }
            observer.complete();
          });
        }
      });
    });
  }

  logout(): void {
    this.currentUser$.next(null);
    sessionStorage.removeItem('currentUser');
  }

  isLoggedIn(): boolean {
    return this.currentUser$.value !== null;
  }

  private setCurrentUser(user: User): void {
    this.currentUser$.next(user);
    sessionStorage.setItem('currentUser', JSON.stringify(user));
  }

  initializeAuth(): void {
    const storedUser = sessionStorage.getItem('currentUser');
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        this.currentUser$.next(user);
      } catch {
        sessionStorage.removeItem('currentUser');
      }
    }
  }
}
