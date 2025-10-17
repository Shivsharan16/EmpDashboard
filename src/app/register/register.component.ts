// import { Component, AfterViewInit, NgZone } from '@angular/core';
// import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
// import { RouterModule, Router } from '@angular/router';
// import { AuthService } from '../auth.service';
// import { CommonModule } from '@angular/common';

// declare const google: any;

// @Component({
//   selector: 'app-register',
//   standalone: true,
//   imports: [ReactiveFormsModule, RouterModule, CommonModule],
//   templateUrl: './register.component.html',
//   styleUrls: ['./register.component.scss']
// })
// export class RegisterComponent implements AfterViewInit {
//   registerForm: FormGroup;
//   submitting: boolean = false;
//   googleLoading = false;
//   message: string = '';
//   messageType: 'success' | 'error' = 'success';

//   constructor(private fb: FormBuilder, private auth: AuthService, private router: Router, private zone: NgZone) {
//     this.registerForm = this.fb.group({
//       username: ['', Validators.required],
//       email: ['', [Validators.required, Validators.email]],
//       password: ['', [Validators.required, Validators.minLength(6)]]
//     });
//   }

//   ngAfterViewInit(): void {
//     const clientId = '509853155765-d1rjp3f5pt5rmorhb0fuj38ck18jaan0.apps.googleusercontent.com';
//     if (typeof window !== 'undefined' && (window as any).google && document.getElementById('gsiSignupBtn')) {
//       (window as any).google.accounts.id.initialize({
//         client_id: clientId,
//         callback: (response: any) => this.onGoogleCredential(response)
//       });
//       (window as any).google.accounts.id.renderButton(
//         document.getElementById('gsiSignupBtn'),
//         { theme: 'outline', size: 'large' }
//       );
//     }
//   }

//   private onGoogleCredential(response: any) {
//     const credential = response?.credential;
//     if (!credential) {
//       return;
//     }
//     this.googleLoading = true;
//     this.message = '';
//     this.zone.run(() => {
//       this.auth.exchangeGoogleCredential(credential).subscribe({
//         next: () => {
//           this.googleLoading = false;
//           this.message = 'Successfully registered and logged in with Google!';
//           this.messageType = 'success';
//           setTimeout(() => this.router.navigate(['/dashboard']), 1000);
//         },
//         error: (err) => {
//           console.error('Google credential exchange failed', err);
//           this.googleLoading = false;
//           this.message = 'Google signup failed. Please try again.';
//           this.messageType = 'error';
//         }
//       });
//     });
//   }

//   get f() {
//     return this.registerForm.controls;
//   }

//   onRegister() {
//     if (this.registerForm.invalid) {
//       this.registerForm.markAllAsTouched();
//       return;
//     }

//     this.submitting = true;
//     this.message = '';

//     this.auth.register(this.registerForm.value).subscribe({
//       next: (res) => {
//         console.log('Register response:', res);
//         this.message = 'Registration successful! Please login.';
//         this.messageType = 'success';
//         this.submitting = false;
//         setTimeout(() => this.router.navigate(['/login']), 1500);
//       },
//       error: (err) => {
//         console.error('Register error:', err);
//         this.message = 'Registration failed. Please try again.';
//         this.messageType = 'error';
//         this.submitting = false;
//       }
//     });
//   }

// }




import { Component, AfterViewInit, NgZone } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { CommonModule } from '@angular/common';

declare const google: any;

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule, CommonModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent implements AfterViewInit {
  registerForm: FormGroup;
  submitting: boolean = false;
  googleLoading: boolean = false;
  message: string = '';
  messageType: 'success' | 'error' = 'success';

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    private zone: NgZone
  ) {
    this.registerForm = this.fb.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngAfterViewInit(): void {
    const clientId = '509853155765-lq62tvot8m3lu3ioi0spiof844tihcp6.apps.googleusercontent.com';
    if (typeof window !== 'undefined' && (window as any).google && document.getElementById('gsiSignupBtn')) {
      (window as any).google.accounts.id.initialize({
        client_id: clientId,
        callback: (response: any) => this.onGoogleCredential(response),
        scope: 'openid profile email'
      });
      (window as any).google.accounts.id.renderButton(
        document.getElementById('gsiSignupBtn'),
        { theme: 'outline', size: 'large' }
      );
    } else {
      console.error('Google SDK not loaded or gsiSignupBtn element not found');
    }
  }

  private onGoogleCredential(response: any) {
    const credential = response?.credential;
    if (!credential) {
      console.error('No credential received from Google');
      this.zone.run(() => {
        this.googleLoading = false;
        this.message = 'Google signup failed: No credential received';
        this.messageType = 'error';
      });
      return;
    }
    console.log('ID Token:', credential);
    this.googleLoading = true;
    this.message = '';
    this.zone.run(() => {
      this.auth.exchangeGoogleCredential(credential).subscribe({
        next: (response) => {
          this.googleLoading = false;
          if (response.token) {
            this.auth.saveToken(response.token, response.user?.name || response.user?.email || 'Google User');
          }
          this.message = 'Successfully registered and logged in with Google!';
          this.messageType = 'success';
          setTimeout(() => this.router.navigate(['/dashboard']), 1000);
        },
        error: (err) => {
          console.error('Google credential exchange failed:', err);
          this.googleLoading = false;
          this.message = err.error?.message || 'Google signup failed. Please try again.';
          this.messageType = 'error';
        }
      });
    });
  }

  get f() {
    return this.registerForm.controls;
  }

  onRegister() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.submitting = true;
    this.message = '';

    this.auth.register(this.registerForm.value).subscribe({
      next: (res) => {
        console.log('Register response:', res);
        this.message = 'Registration successful! Please login.';
        this.messageType = 'success';
        this.submitting = false;
        setTimeout(() => this.router.navigate(['/login']), 1500);
      },
      error: (err) => {
        console.error('Register error:', err);
        this.message = err.error?.message || 'Registration failed. Please try again.';
        this.messageType = 'error';
        this.submitting = false;
      }
    });
  }
}