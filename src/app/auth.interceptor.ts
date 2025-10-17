import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { AuthService } from './auth.service';
import { Observable } from 'rxjs';



@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private auth: AuthService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>>{
    // Do NOT attach Authorization header when exchanging Google ID token
    if (req.url.includes('/api/auth/google-auth')) {
      return next.handle(req);
    }

    const token = this.auth.getToken();

     if (token) {
      const cloned = req.clone({
        setHeaders: {Authorization: `Bearer ${token}`}
      });
      return next.handle(cloned);
    }

    return next.handle(req);
  }
  }
