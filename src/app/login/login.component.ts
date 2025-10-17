import { Component, AfterViewInit, NgZone } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../auth.service';

declare const google: any;

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements AfterViewInit {
  loginForm: FormGroup;
  submitting = false;
  googleLoading = false;
  message: string = '';
  messageType: 'success' | 'error' = 'success';

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router, private zone: NgZone) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  ngAfterViewInit(): void {
    const clientId = '509853155765-lq62tvot8m3lu3ioi0spiof844tihcp6.apps.googleusercontent.com';
    if (typeof window !== 'undefined' && (window as any).google && document.getElementById('gsiBtn')) {
      (window as any).google.accounts.id.initialize({
        client_id: clientId,
        callback: (response: any) => this.onGoogleCredential(response)
      });
      (window as any).google.accounts.id.renderButton(
        document.getElementById('gsiBtn'),
        { theme: 'outline', size: 'large' }
      );
      // Intentionally not calling prompt() to avoid COOP postMessage issues
    }
  }

  private onGoogleCredential(response: any) {
    const credential = response?.credential;
    if (!credential) {
      return;
    }
    this.googleLoading = true;
    // Run navigation and state updates inside Angular zone
    this.zone.run(() => {
      this.auth.exchangeGoogleCredential(credential).subscribe({
        next: (res: any) => {
          this.googleLoading = false;
          this.message = 'Successfully logged in with Google!';
          this.messageType = 'success';
          setTimeout(() => this.router.navigate(['/dashboard']), 1000);
        },
        error: (err) => {
          console.error('Google credential exchange failed', err);
          this.googleLoading = false;
          this.message = 'Google login failed. Please try again.';
          this.messageType = 'error';
        }
      });
    });
  }

  onLogin() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.submitting = true;

    this.auth.login(this.loginForm.value).subscribe({
      next: (res: any) => {
        this.submitting = false;

        this.auth.saveToken(res.token, this.loginForm.value.username);
        this.message = `Welcome ${this.loginForm.value.username}!`;
        this.messageType = 'success';

        setTimeout(() => this.router.navigate(['/dashboard']), 1000);
      },
      error: () => {
        this.submitting = false;
        this.message = 'Invalid username or password.';
        this.messageType = 'error';
      }
    });
  }

  async loginWithGoogle() {
    this.googleLoading = true;
    this.message = '';

    // If Google Identity Services is available, trigger the prompt which uses the callback
    // already registered in ngAfterViewInit (onGoogleCredential). Otherwise fall back
    // to a server-side OAuth redirect.
    if (typeof window !== 'undefined' && (window as any).google && (window as any).google.accounts && (window as any).google.accounts.id) {
      try {
        // trigger the GSI prompt; the onGoogleCredential callback will handle the credential exchange
        (window as any).google.accounts.id.prompt();
        // do not block here — onGoogleCredential will handle success/failure UI updates/navigation
        this.googleLoading = false;
        return;
      } catch (error) {
        this.googleLoading = false;
        this.message = 'Google login failed. Please try again.';
        this.messageType = 'error';
        console.error('Google prompt error:', error);
        throw error;
      }
    } else {
      // Fallback: redirect to server-side OAuth endpoint
      try {
        window.location.href = '/auth/google';
        return;
      } catch (error) {
        this.googleLoading = false;
        this.message = 'Google login failed. Please try again.';
        this.messageType = 'error';
        console.error('Google login error:', error);
        throw error;
      }
    }
  }
}