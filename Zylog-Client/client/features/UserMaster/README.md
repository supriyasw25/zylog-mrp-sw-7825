# User Master Module

## Overview

The User Master module provides comprehensive user management functionality for the ZyLog MRP system. It follows the same architectural pattern as other master modules and includes full CRUD operations.

## API Endpoints Used

- `GET /User/ShowUserList` - Get paginated list of users with filters
- `POST /User/AddUser` - Add new user
- `GET /User/GetUserDetails` - Get user details by ID
- `POST /User/UpdateUser` - Update existing user

## Features

### 1. User List Page (`/users`)
- Paginated user listing
- Search functionality
- Status filtering (Active/Inactive)
- Export to Excel
- Responsive table with user information
- Actions: View, Edit, Delete

### 2. User Form Page (`/users/add`, `/users/edit/:id`)
- Comprehensive form with validation
- Basic Information: Username, Full Name, Email, Phone
- Security: Password fields (for new users)
- Company & Role selection
- Employee Details: Code, Department, Designation, Joining Date
- Status management
- Form validation using Zod schema

### 3. User View Page (`/users/view/:id`)
- Detailed user profile display
- User avatar placeholder
- Contact information
- Role and company details
- Employee information
- Account status and dates
- Edit button for quick access

### 4. Components
- `DeleteConfirmationDialog` - Reusable delete confirmation
- Protected routes with authentication

## Data Types

### UserDto
```typescript
interface UserDto {
  userId: number;
  userName: string;
  fullName: string;
  email: string;
  phoneNumber?: string;
  companyId: number;
  companyName?: string;
  roleId: number;
  roleName?: string;
  isActive: boolean;
  createdDate: string;
  lastLoginDate?: string;
  department?: string;
  designation?: string;
  employeeCode?: string;
  joiningDate?: string;
  reportingManagerId?: number;
  reportingManagerName?: string;
}
```

### AddUserDto
```typescript
interface AddUserDto {
  userName: string;
  fullName: string;
  email: string;
  password: string;
  phoneNumber?: string;
  companyId: number;
  roleId: number;
  isActive: boolean;
  department?: string;
  designation?: string;
  employeeCode?: string;
  joiningDate?: string;
  reportingManagerId?: number;
  userId?: number; // For updates
}
```

## Services

### userService
- `getUsers()` - Fetch paginated user list
- `getUserById()` - Get single user details
- `addUser()` - Create new user
- `updateUser()` - Update existing user
- `deleteUser()` - Delete user (if API supports)
- `exportUsersToExcel()` - Export functionality

## Hooks

### useUserList
- Manages user list state
- Pagination controls
- Filter management
- Data fetching with React Query

### useUser
- Single user data fetching
- Loading states
- Error handling

### useUserMutations
- Add, update, delete operations
- Success/error notifications
- Cache invalidation

### useUserExport
- Excel export functionality
- Loading states
- File download management

## Routing

All routes are protected and require authentication:

- `/users` - User list page
- `/users/add` - Add new user
- `/users/edit/:id` - Edit existing user
- `/users/view/:id` - View user details

## Navigation

User Master is accessible through:
- Sidebar: Masters > User Master
- Direct URL navigation
- Breadcrumb navigation

## Features Implemented

✅ **List View**: Paginated table with search and filters  
✅ **Add User**: Complete form with validation  
✅ **Edit User**: Pre-populated form for updates  
✅ **View User**: Detailed read-only user profile  
✅ **Delete User**: Confirmation dialog with details  
✅ **Export**: Excel export functionality  
✅ **Authentication**: All routes protected  
✅ **Loading States**: Proper loading indicators  
✅ **Error Handling**: User-friendly error messages  
✅ **Responsive Design**: Works on all screen sizes  
✅ **Form Validation**: Comprehensive input validation  
✅ **Toast Notifications**: Success/error feedback  

## Integration

The User Master integrates with:
- Authentication system (protected routes)
- Company Master (company selection)
- Role management system
- Navigation sidebar
- Global state management
- HTTP service with automatic token injection

## Usage

1. **Access**: Navigate to Masters > User Master in sidebar
2. **List Users**: View all users with search/filter options
3. **Add User**: Click "Add User" button, fill form, submit
4. **Edit User**: Click edit icon, modify fields, save
5. **View Details**: Click view icon for full user profile
6. **Delete User**: Click delete icon, confirm in dialog
7. **Export**: Click export button to download Excel file

The module follows all established patterns and conventions used throughout the ZyLog MRP system.
