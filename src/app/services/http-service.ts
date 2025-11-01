import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Stock } from '../models/Stock';
import { User } from '../models/User';

@Injectable({ providedIn: 'root' })
export class HttpService {
  private REST_API_SERVER = 'http://localhost:3000';
  private httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
  };

  constructor(private httpClient: HttpClient) {}

  // Stock related methods
  public getStocks(): Observable<Stock[]> {
    return this.httpClient.get<Stock[]>(`${this.REST_API_SERVER}/stocks`);
  }

  public getStockById(id: number): Observable<Stock> {
    return this.httpClient.get<Stock>(`${this.REST_API_SERVER}/stocks/${id}`);
  }

  public searchStocks(term: string): Observable<Stock[]> {
    // Sử dụng full-text search của json-server
    // Tìm theo name hoặc code
    return this.httpClient.get<Stock[]>(
      `${this.REST_API_SERVER}/stocks?q=${encodeURIComponent(term)}`
    );
  }

  public postStock(stock: Stock): Observable<Stock> {
    return this.httpClient.post<Stock>(
      `${this.REST_API_SERVER}/stocks`, 
      stock, 
      this.httpOptions
    );
  }

  public putStock(id: number, stock: Partial<Stock>): Observable<Stock> {
    return this.httpClient.put<Stock>(
      `${this.REST_API_SERVER}/stocks/${id}`,
      stock,
      this.httpOptions
    );
  }

  public deleteStock(id: number): Observable<void> {
    return this.httpClient.delete<void>(
      `${this.REST_API_SERVER}/stocks/${id}`, 
      this.httpOptions
    );
  }

  // User related methods
  public login(credentials: { username: string; password: string }): Observable<User> {
    return this.httpClient.post<User>(
      `${this.REST_API_SERVER}/login`,
      credentials,
      this.httpOptions
    );
  }

  public register(userData: User): Observable<User> {
    return this.httpClient.post<User>(
      `${this.REST_API_SERVER}/register`,
      userData,
      this.httpOptions
    );
  }

  public getUsers(): Observable<User[]> {
    return this.httpClient.get<User[]>(
      `${this.REST_API_SERVER}/users`, 
      this.httpOptions
    );
  }

  public getUserById(id: number): Observable<User> {
    return this.httpClient.get<User>(
      `${this.REST_API_SERVER}/users/${id}`, 
      this.httpOptions
    );
  }

  public createUser(body: Partial<User>): Observable<User> {
    return this.httpClient.post<User>(
      `${this.REST_API_SERVER}/users`, 
      body, 
      this.httpOptions
    );
  }

  public updateUser(id: number, body: Partial<User>): Observable<User> {
    return this.httpClient.put<User>(
      `${this.REST_API_SERVER}/users/${id}`, 
      body, 
      this.httpOptions
    );
  }

  public deleteUser(id: number): Observable<void> {
    return this.httpClient.delete<void>(
      `${this.REST_API_SERVER}/users/${id}`, 
      this.httpOptions
    );
  }

  public checkCredentials(username: string, password: string): Observable<User[]> {
    return this.httpClient.get<User[]>(
      `${this.REST_API_SERVER}/users?username=${username}&password=${password}`,
      this.httpOptions
    );
  }

  public checkUsernameExists(username: string): Observable<User[]> {
    return this.httpClient.get<User[]>(
      `${this.REST_API_SERVER}/users?username=${username}`,
      this.httpOptions
    );
  }
}