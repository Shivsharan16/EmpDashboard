// import { Injectable } from '@angular/core';
// import { OAuthService, AuthConfig, NullValidationHandler } from 'angular-oauth2-oidc';

// // Provide your actual values here or load from an env service
// export const authConfig: AuthConfig = {
//   issuer: 'https://accounts.google.com/.well-known/openid-configuration',
//   redirectUri: window.location.origin,
//   clientId: '509853155765-d1rjp3f5pt5rmorhb0fuj38ck18jaan0.apps.googleusercontent.com',
//   responseType: 'code',
//   scope: 'openid profile email',
//   showDebugInformation: false,
//   requireHttps: true,
//   useSilentRefresh: true,
//   silentRefreshRedirectUri: window.location.origin + '/silent-refresh.html'
// };

// @Injectable({ providedIn: 'root' })
// export class AuthOauthService {
//   constructor(private oauthService: OAuthService) {}

//   initializeAuth(): Promise<void> {
//     this.oauthService.configure(authConfig);
//     this.oauthService.setStorage(localStorage);
//     this.oauthService.tokenValidationHandler = new NullValidationHandler();

//     return this.oauthService.loadDiscoveryDocumentAndTryLogin().then(() => {
//       if (!this.oauthService.hasValidAccessToken()) {
//         // Try silent refresh first; if it fails, app can trigger login manually
//         return this.oauthService.silentRefresh().catch(() => {});
//       }
//       // Ensure a Promise<void> is always returned from the then callback
//       return Promise.resolve();
//     }) as Promise<void>;
//   }

//   login(): void {
//     this.oauthService.initCodeFlow();
//   }

//   logout(): void {
//     this.oauthService.logOut();
//   }

//   getAccessToken(): string | null {
//     const token = this.oauthService.getAccessToken();
//     return token || null;
//   }

//   isLoggedIn(): boolean {
//     return this.oauthService.hasValidAccessToken();
//   }
// }

import { Injectable } from '@angular/core';
import { OAuthService, AuthConfig, NullValidationHandler } from 'angular-oauth2-oidc';

export const authConfig: AuthConfig = {
  issuer: 'https://accounts.google.com/.well-known/openid-configuration',
  redirectUri: window.location.origin,
  clientId: '509853155765-d1rjp3f5pt5rmorhb0fuj38ck18jaan0.apps.googleusercontent.com',
  responseType: 'code',
  scope: 'openid profile email',
  showDebugInformation: false,
  requireHttps: true,
  useSilentRefresh: true,
  silentRefreshRedirectUri: window.location.origin + '/silent-refresh.html'
};

@Injectable({ providedIn: 'root' })
export class AuthOauthService {
  constructor(private oauthService: OAuthService) {}

  initializeAuth(): Promise<void> {
    this.oauthService.configure(authConfig);
    this.oauthService.setStorage(localStorage);
    this.oauthService.tokenValidationHandler = new NullValidationHandler();

    return this.oauthService.loadDiscoveryDocumentAndTryLogin().then(() => {
      if (!this.oauthService.hasValidAccessToken()) {
        return this.oauthService.silentRefresh().catch(() => Promise.resolve());
      }
      return Promise.resolve();
    });
  }

  login(): void {
    this.oauthService.initCodeFlow();
  }

  logout(): void {
    this.oauthService.logOut();
  }

  getAccessToken(): string | null {
    return this.oauthService.getAccessToken() || null;
  }

  isLoggedIn(): boolean {
    return this.oauthService.hasValidAccessToken();
  }
}