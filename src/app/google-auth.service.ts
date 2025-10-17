import { Injectable } from '@angular/core';
import { SocialAuthService, SocialUser, GoogleLoginProvider } from '@abacritt/angularx-social-login';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GoogleAuthService {
  private userSubject = new BehaviorSubject<SocialUser | null>(null);
  public user$ = this.userSubject.asObservable();
  
  private baseUrl = 'https://localhost:7030/api/auth';

  constructor(
    private socialAuthService: SocialAuthService,
    private http: HttpClient
  ) {
    this.socialAuthService.authState.subscribe((user) => {
      this.userSubject.next(user);
    });
  }

  signInWithGoogle(): Promise<SocialUser> {
    return this.socialAuthService.signIn(GoogleLoginProvider.PROVIDER_ID);
  }

  signOut(): Promise<any> {
    return this.socialAuthService.signOut();
  }

  getCurrentUser(): SocialUser | null {
    return this.userSubject.value;
  }

  isAuthenticated(): boolean {
    return !!this.userSubject.value;
  }

  // Send Google user data to backend for registration/login
  authenticateWithBackend(user: SocialUser): Observable<any> {
    const userData = {
      googleId: user.id,
      email: user.email,
      name: user.name,
      firstName: user.firstName,
      lastName: user.lastName,
      photoUrl: user.photoUrl,
      IdToken: user.idToken
    };
    
    return this.http.post(`${this.baseUrl}/google-auth`, userData);
  }

  // Refresh auth state
  refreshAuthState(): void {
    this.socialAuthService.refreshAuthToken(GoogleLoginProvider.PROVIDER_ID);
  }
}
