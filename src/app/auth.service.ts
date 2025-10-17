// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable, BehaviorSubject } from 'rxjs';
// import { GoogleAuthService } from './google-auth.service';
// import { SocialUser } from '@abacritt/angularx-social-login';

// @Injectable({ providedIn: 'root' })
// export class AuthService {
//   private baseUrl = 'https://localhost:7030/api/auth';
//   private authStateSubject = new BehaviorSubject<boolean>(false);
//   public authState$ = this.authStateSubject.asObservable();

//   constructor(
//     private http: HttpClient,
//     private googleAuthService: GoogleAuthService
//   ) {
//     // Check if user is already logged in
//     this.checkAuthState();

//     // Listen to Google auth changes
//     this.googleAuthService.user$.subscribe(user => {
//       if (user) {
//         this.handleGoogleUser(user);
//       }
//     });
//   }

//   register(data: any): Observable<any> {
//     return this.http.post(`${this.baseUrl}/register`, data, {responseType:'text'});
//   }

//   login(data: any): Observable<any> {
//     return this.http.post(`${this.baseUrl}/login`, data);
//   }

//   // Exchange GIS credential (ID token) for backend JWT
//   exchangeGoogleCredential(credential: string): Observable<any> {
//     // Point to existing backend route
//     return this.http.post(`${this.baseUrl}/google-auth`, { idToken: credential });
//   }

//   // Google OAuth login
//   async loginWithGoogle(): Promise<void> {
//     try {
//       const googleUser = await this.googleAuthService.signInWithGoogle();
//       this.handleGoogleUser(googleUser);
//     } catch (error) {
//       console.error('Google login failed:', error);
//       throw error;
//     }
//   }

//   private handleGoogleUser(user: SocialUser): void {
//     this.googleAuthService.authenticateWithBackend(user).subscribe({
//       next: (response: any) => {
//         if (response.token) {
//           this.saveToken(response.token, user.name || user.email);
//           this.authStateSubject.next(true);
//         }
//       },
//       error: (error) => {
//         console.error('Backend authentication failed:', error);
//         // Handle error - maybe show user a message
//       }
//     });
//   }

//   saveToken(token: string, username: string) {
//     localStorage.setItem('jwt', token);
//     localStorage.setItem('username', username);
//     this.authStateSubject.next(true);
//   }

//   getToken(): string | null {
//     return localStorage.getItem('jwt');
//   }

//   getUsername(): string | null {
//     return localStorage.getItem('username');
//   }

//   async logout() {
//     // Clear local storage
//     localStorage.removeItem('jwt');
//     localStorage.removeItem('username');

//     // Sign out from Google if authenticated
//     if (this.googleAuthService.isAuthenticated()) {
//       await this.googleAuthService.signOut();
//     }

//     this.authStateSubject.next(false);
//   }

//   isLoggedIn(): boolean {
//     return !!this.getToken();
//   }

//   private checkAuthState(): void {
//     const token = this.getToken();
//     this.authStateSubject.next(!!token);
//   }

//   getCurrentUser(): SocialUser | null {
//     return this.googleAuthService.getCurrentUser();
//   }
// }


// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable, BehaviorSubject } from 'rxjs';
// import { GoogleAuthService } from './google-auth.service';
// import { SocialUser } from '@abacritt/angularx-social-login';

// @Injectable({
//   providedIn: 'root'
// })
// export class AuthService {
//   private baseUrl = 'https://localhost:7030/api/auth';
//   private authStateSubject = new BehaviorSubject<boolean>(false);
//   public authState$ = this.authStateSubject.asObservable();

//   constructor(
//     private http: HttpClient,
//     private googleAuthService: GoogleAuthService
//   ) {
//     this.checkAuthState();

//     // Subscribe to Google login changes
//     this.googleAuthService.user$.subscribe(user => {
//       if (user) {
//         this.handleGoogleUser(user);
//       }
//     });
//   }

//   // ==========================
//   // ✅ Normal Registration/Login
//   // ==========================

//   register(data: any): Observable<any> {
//     return this.http.post(`${this.baseUrl}/register`, data, { responseType: 'text' });
//   }

//   login(data: any): Observable<any> {
//     return this.http.post(`${this.baseUrl}/login`, data);
//   }

//   // ==========================
//   // ✅ Google Authentication
//   // ==========================

//   // Step 1: Exchange Google ID token with backend for JWT
//   exchangeGoogleCredential(IdToken: string): Observable<any> {
//     return this.http.post(`${this.baseUrl}/google-auth`, { IdToken});
//   }

//   // Step 2: Login via Google (Frontend)
//   async loginWithGoogle(): Promise<void> {
//     try {
//       const googleUser = await this.googleAuthService.signInWithGoogle();
//       if (googleUser) {
//         this.handleGoogleUser(googleUser);
//       }
//     } catch (error) {
//       console.error('Google login failed:', error);
//       throw error;
//     }
//   }

//   // Step 3: Send Google user to backend
//   private handleGoogleUser(user: SocialUser): void {
//     this.googleAuthService.authenticateWithBackend(user).subscribe({
//       next: (response: any) => {
//         if (response && response.token) {
//           this.saveToken(response.token, user.name || user.email);
//           this.authStateSubject.next(true);
//         }
//       },
//       error: (error) => {
//         console.error('Backend authentication failed:', error);
//       }
//     });
//   }

//   // ==========================
//   // ✅ Token Handling
//   // ==========================

//   saveToken(token: string, username: string) {
//     localStorage.setItem('jwt', token);
//     localStorage.setItem('username', username);
//     this.authStateSubject.next(true);
//   }

//   getToken(): string | null {
//     return localStorage.getItem('jwt');
//   }

//   getUsername(): string | null {
//     return localStorage.getItem('username');
//   }

//   async logout() {
//     localStorage.removeItem('jwt');
//     localStorage.removeItem('username');

//     if (this.googleAuthService.isAuthenticated()) {
//       await this.googleAuthService.signOut();
//     }

//     this.authStateSubject.next(false);
//   }

//   isLoggedIn(): boolean {
//     return !!this.getToken();
//   }

//   private checkAuthState(): void {
//     const token = this.getToken();
//     this.authStateSubject.next(!!token);
//   }

//   getCurrentUser(): SocialUser | null {
//     return this.googleAuthService.getCurrentUser();
//   }
// }


import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'https://localhost:7030/api/auth';
  private authStateSubject = new BehaviorSubject<boolean>(false);
  public authState$ = this.authStateSubject.asObservable();

  constructor(private http: HttpClient) {
    this.checkAuthState();
  }

  // Normal Registration/Login
  register(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/register`, data, { responseType: 'text' });
  }

  login(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/login`, data);
  }

  // Google Authentication
  exchangeGoogleCredential(idToken: string): Observable<any> {
    console.log('Sending ID Token:', idToken); // Log for debugging
    return this.http.post(`${this.baseUrl}/google-auth`, { IdToken: idToken });
  }

  // Token Handling
  saveToken(token: string, username: string) {
    localStorage.setItem('jwt', token);
    localStorage.setItem('username', username);
    this.authStateSubject.next(true);
  }

  getToken(): string | null {
    return localStorage.getItem('jwt');
  }

  getUsername(): string | null {
    return localStorage.getItem('username');
  }

  logout() {
    localStorage.removeItem('jwt');
    localStorage.removeItem('username');
    this.authStateSubject.next(false);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  private checkAuthState(): void {
    const token = this.getToken();
    this.authStateSubject.next(!!token);
  }
}