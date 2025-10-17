# Google OAuth2 Setup Instructions

This project now includes Google OAuth2 authentication for both login and registration. Follow these steps to complete the setup:

## 1. Google Cloud Console Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API:
   - Go to "APIs & Services" > "Library"
   - Search for "Google+ API" and enable it
4. Create OAuth 2.0 credentials:
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "OAuth 2.0 Client IDs"
   - Choose "Web application"
   - Add authorized redirect URIs:
     - `http://localhost:4200` (for development)
     - Your production domain (for production)

## 2. Update Configuration

1. Copy your Google Client ID from the Google Cloud Console
2. Open `src/app/app.config.ts`
3. Replace `YOUR_GOOGLE_CLIENT_ID` with your actual Client ID:

```typescript
provider: new GoogleLoginProvider(
  'your-actual-client-id-here.googleusercontent.com'
)
```

## 3. Backend Integration

Make sure your backend API supports Google OAuth authentication at:
- `POST https://localhost:7030/api/auth/google-auth`

The backend should:
1. Verify the Google ID token
2. Create or find the user account
3. Generate a JWT token
4. Return the token and user information

Expected request payload:
```json
{
  "googleId": "string",
  "email": "string",
  "name": "string",
  "firstName": "string",
  "lastName": "string",
  "photoUrl": "string",
  "idToken": "string"
}
```

Expected response:
```json
{
  "token": "jwt-token-here",
  "user": {
    "id": "string",
    "email": "string",
    "name": "string"
  }
}
```

## 4. Features Included

### Login Component
- Traditional username/password login
- Google OAuth login with loading states
- Error handling and success messages

### Register Component
- Traditional registration form
- Google OAuth signup (creates account automatically)
- Form validation and error handling

### Authentication Service
- Unified authentication handling
- Google OAuth integration
- Token management
- Auth state management

### Navigation
- Shows logged-in user's name
- Logout functionality
- Login redirect when not authenticated

### Auth Guard
- Protects routes requiring authentication
- Redirects to login when not authenticated

## 5. Usage

Users can now:
1. Register using traditional form or Google OAuth
2. Login using traditional form or Google OAuth
3. Access protected routes after authentication
4. Logout from any authenticated state

## 6. Dependencies

The following packages are already installed:
- `@abacritt/angularx-social-login`: For Google OAuth integration
- `angular-oauth2-oidc`: Alternative OAuth library (configured but not actively used)
- `jwt-decode`: For JWT token handling

## 7. Security Notes

- Never commit your Google Client ID to version control
- Use environment variables for different environments
- Ensure your backend properly validates Google ID tokens
- Implement proper CORS settings for your backend
