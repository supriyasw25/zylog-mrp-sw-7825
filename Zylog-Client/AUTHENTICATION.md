# Authentication System Documentation

## Overview

This project implements a comprehensive authentication system with JWT token management, automatic token injection for API calls, and protected routing.

## Features

- ✅ **Login Page** with form validation
- ✅ **JWT Token Management** - automatic storage and retrieval
- ✅ **Protected Routes** - automatic redirection to login
- ✅ **Auth Context** - global authentication state management
- ✅ **Automatic Token Injection** - all API calls include authentication headers
- ✅ **User Session Persistence** - login state survives page refresh
- ✅ **User Profile Display** - shows user info in header with logout

## Files Created/Modified

### Core Authentication Files
- `shared/auth.ts` - Authentication TypeScript interfaces
- `client/services/authService.ts` - Authentication service with API calls
- `client/contexts/AuthContext.tsx` - React context for auth state management
- `client/pages/Login.tsx` - Login page with validation
- `client/components/ProtectedRoute.tsx` - Route wrapper for authentication
- `client/services/httpService.ts` - HTTP service with automatic token injection

### Modified Files
- `client/App.tsx` - Added AuthProvider, Login route, and ProtectedRoute wrappers
- `client/components/Header.tsx` - Added user info display and logout functionality
- `client/features/ItemMaster/services/itemService.ts` - Updated to use authenticated fetch

## Usage

### 1. Login Flow

The login page (`/login`) includes:
- Username and password fields with validation
- Form validation using Zod schema
- Loading states and error handling
- Automatic redirection after successful login

### 2. Authentication API

**Login Request:**
```typescript
POST /api/Account/Login
{
  "username": "string",
  "password": "string"
}
```

**Expected Response:**
```typescript
{
  "status": 200,
  "Username": "Ganesh",
  "FullName": "Ganesh Bansode",
  "Token": "eyJhbGciOiJIUzUxMiIs...",
  "Email": "ganesh.bansode@actin.co.in",
  "id": 8,
  "CompanyId": 1,
  "Role": {
    "RoleName": "User"
  }
}
```

### 3. Local Storage Management

All authentication data is stored in localStorage:
- `auth_token` - JWT token
- `auth_user` - Complete user object
- `auth_user_id` - User ID
- `auth_username` - Username
- `auth_full_name` - Full name
- `auth_email` - Email address
- `auth_company_id` - Company ID
- `auth_role` - User role

### 4. Using Authentication in Components

```typescript
import { useAuth } from '../contexts/AuthContext';

function MyComponent() {
  const { user, isAuthenticated, logout, login } = useAuth();
  
  // Access user data
  console.log(user.fullName);
  
  // Check authentication status
  if (!isAuthenticated) {
    return <div>Please login</div>;
  }
  
  // Logout
  const handleLogout = () => {
    logout();
  };
}
```

### 5. Making Authenticated API Calls

#### Option 1: Using AuthService (Current Pattern)
```typescript
import { AuthService } from '../services/authService';

// Make authenticated request
const response = await AuthService.authenticatedFetch('/api/Items', {
  method: 'GET'
});
```

#### Option 2: Using HttpService (Recommended Pattern)
```typescript
import HttpService from '../services/httpService';

// GET request
const response = await HttpService.get('/Item/ShowItemMasterList');
const data = await HttpService.handleJsonResponse(response);

// POST request
const response = await HttpService.post('/Item/AddItemMaster', itemData);
const result = await HttpService.handleJsonResponse(response);

// File upload
const formData = new FormData();
formData.append('file', file);
const response = await HttpService.post('/Item/ImportItemExcel', formData);
```

### 6. Protected Routes

All routes are automatically protected using the `ProtectedRoute` component:

```typescript
<Route path="/items" element={<ProtectedRoute><ItemListPage /></ProtectedRoute>} />
```

Non-authenticated users are automatically redirected to `/login`.

### 7. Header Integration

The header component now displays:
- User's full name in greeting
- User profile dropdown with:
  - User information (name, email, role)
  - Profile link
  - Settings link
  - Logout button

## Security Features

1. **Automatic Token Expiry Handling** - 401 responses trigger automatic logout
2. **Secure Token Storage** - JWT tokens stored in localStorage
3. **Route Protection** - All routes require authentication
4. **CSRF Protection** - All requests include authentication headers

## Development Guidelines

### Adding New API Services

When creating new services, use the `HttpService` pattern:

```typescript
export class MyService {
  private static endpoint = '/MyEndpoint';

  static async getData() {
    try {
      const response = await HttpService.get(`${this.endpoint}/GetData`);
      return await HttpService.handleJsonResponse(response);
    } catch (error) {
      console.error('Error fetching data:', error);
      throw error;
    }
  }
}
```

### Adding New Protected Routes

Wrap new routes with `ProtectedRoute`:

```typescript
<Route 
  path="/new-feature" 
  element={<ProtectedRoute><NewFeaturePage /></ProtectedRoute>} 
/>
```

### Accessing User Data

Use the `useAuth` hook to access current user information:

```typescript
const { user } = useAuth();
console.log(`Welcome ${user.fullName}!`);
```

## Testing

The authentication system supports:
- Unit testing with mock authentication states
- Integration testing with protected routes
- E2E testing with login flows

## API Integration

The system expects the backend to:
1. Return the specified login response format
2. Accept `Authorization: Bearer {token}` headers
3. Return 401 status codes for unauthorized requests
4. Validate JWT tokens on protected endpoints

## Troubleshooting

### Common Issues

1. **Login fails with network error**
   - Check if API_BASE URL is correct in `authService.ts`
   - Verify backend is running on `http://localhost:5285`

2. **Token not being sent with requests**
   - Ensure you're using `HttpService` or `AuthService.authenticatedFetch`
   - Check that token exists in localStorage

3. **Redirected to login after successful authentication**
   - Check token expiry
   - Verify JWT token format
   - Check browser console for 401 errors

4. **User data not persisting after page refresh**
   - Check localStorage for auth data
   - Verify `AuthProvider` is wrapping the app correctly
