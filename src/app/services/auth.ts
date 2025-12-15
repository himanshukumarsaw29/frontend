// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root',
// })
// export class Auth {
  
// }

// import { Injectable, inject } from '@angular/core'; // 'inject' is modern way
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';

// @Injectable({
//   providedIn: 'root'
// })
// export class AuthService {
//   private apiUrl = 'http://localhost:6060/auth';
//   private http = inject(HttpClient); // Modern injection style

//   register(userData: any): Observable<any> {
//     return this.http.post(`${this.apiUrl}/register`, userData);
//   }

//   login(credentials: any): Observable<any> {
//     return this.http.post(`${this.apiUrl}/token`, credentials);
//   }

//   logout(): Observable<any> {
//     return this.http.post(`${this.apiUrl}/logout`, {});
//   }
// }




import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs'; // <--- Import tap & BehaviorSubject

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:6060/auth';
  private http = inject(HttpClient);

  // 1. Create a BehaviorSubject to hold the login state
  // Check localStorage on startup to keep user logged in on refresh
  private isLoggedInSubject = new BehaviorSubject<boolean>(this.hasToken());
  
  // 2. Expose it as an Observable for components to subscribe
  isLoggedIn$ = this.isLoggedInSubject.asObservable();

  constructor() { }

  private hasToken(): boolean {
    return !!localStorage.getItem('user_session'); 
  }

  register(userData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, userData);
  }

  login(credentials: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/token`, credentials).pipe(
      tap(() => {
        // 3. On success, update state to TRUE
        localStorage.setItem('user_session', 'active');
        this.isLoggedInSubject.next(true);
      })
    );
  }

  logout(): Observable<any> {
    return this.http.post(`${this.apiUrl}/logout`, {}).pipe(
      tap(() => {
        // 4. On logout, update state to FALSE
        localStorage.removeItem('user_session');
        this.isLoggedInSubject.next(false);
      })
    );
  }
}