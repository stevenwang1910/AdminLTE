# AdminLTE Permission Management Guide

This guide explains how to use the permission management system in AdminLTE to control menu visibility and page access based on user roles and permissions.

## Table of Contents

1. [Permission JSON Structure](#permission-json-structure)
2. [Integration](#integration)
3. [Menu Visibility Control](#menu-visibility-control)
4. [Page Element Visibility Control](#page-element-visibility-control)
5. [Route Access Control](#route-access-control)
6. [Dynamic Permission Updates](#dynamic-permission-updates)
7. [API Reference](#api-reference)

## Permission JSON Structure

The permission configuration is defined in a JSON object with the following structure:

```javascript
window.ltePermissionConfig = {
  user: {
    id: '1',
    name: 'Alexander Pierce',
    email: 'alexander.pierce@example.com',
    roles: [
      {
        id: '1',
        name: 'Admin',
        permissions: ['view_users', 'edit_users', 'view_roles', 'edit_roles', 'view_permissions']
      }
    ],
    permissions: ['create_users']
  },
  routes: [
    {
      path: '/permission-example.html',
      permissions: ['view_permissions']
    }
  ],
  menu: [],
  unauthorizedRedirect: '/index.html',
  permissionDeniedMessage: 'You do not have permission to access this page.'
}
```

### User Object

The `user` object contains information about the current user, including their roles and permissions:

- `id`: Unique identifier for the user
- `name`: User's full name
- `email`: User's email address
- `roles`: Array of roles assigned to the user
  - `id`: Unique identifier for the role
  - `name`: Role name
  - `permissions`: Array of permissions assigned to the role
- `permissions`: Array of additional permissions assigned directly to the user

### Routes Array

The `routes` array defines which permissions are required to access specific routes:

- `path`: The URL path of the route
- `permissions`: Array of permissions required to access the route (user must have at least one)

### Menu Array

The `menu` array defines the menu structure (currently not used, but reserved for future use).

### Other Configuration

- `unauthorizedRedirect`: URL to redirect to when a user tries to access an unauthorized route
- `permissionDeniedMessage`: Message to display when a user tries to access an unauthorized route

## Integration

To use the permission management system, you need to:

1. Include the AdminLTE JavaScript file in your HTML:
   ```html
   <script src="../../dist/js/adminlte.min.js"></script>
   ```

2. Define the permission configuration before the AdminLTE script is loaded:
   ```html
   <script>
     window.ltePermissionConfig = {
       // Your permission configuration here
     }
   </script>
   ```

## Menu Visibility Control

To control the visibility of menu items based on permissions, add the `data-lte-permission` attribute to the menu item element:

```html
<li class="nav-item" data-lte-permission="view_users">
  <a href="#" class="nav-link">
    <i class="nav-icon fas fa-users"></i>
    <p>
      Users
      <i class="fas fa-angle-left right"></i>
    </p>
  </a>
  <ul class="nav nav-treeview">
    <li class="nav-item" data-lte-permission="create_users">
      <a href="#" class="nav-link">
        <i class="far fa-circle nav-icon"></i>
        <p>Create User</p>
      </a>
    </li>
    <!-- Other menu items -->
  </ul>
</li>
```

The menu item will only be visible if the user has at least one of the specified permissions.

## Page Element Visibility Control

To control the visibility of page elements based on permissions, use the following data attributes:

### data-lte-permission

Elements with this attribute will only be visible if the user has at least one of the specified permissions:

```html
<button class="btn btn-primary" data-lte-permission="create_users">Create User</button>
```

### data-lte-permission-exclude

Elements with this attribute will be hidden if the user has at least one of the specified permissions:

```html
<button class="btn btn-danger" data-lte-permission-exclude="delete_users">Delete User</button>
```

## Route Access Control

The permission management system automatically checks if the user has access to the current route when the page loads. If the user does not have the required permissions, they will be redirected to the URL specified in `unauthorizedRedirect` and the `permissionDeniedMessage` will be displayed.

## Dynamic Permission Updates

You can dynamically update the user's permissions and refresh the UI without reloading the page:

```javascript
// Get the permission manager instance
const permissionManager = window.ltePermissionManager;

// Define new user permissions
const newUser = {
  id: '2',
  name: 'John Doe',
  email: 'john.doe@example.com',
  roles: [
    {
      id: '2',
      name: 'Editor',
      permissions: ['view_users', 'view_roles']
    }
  ],
  permissions: []
};

// Update permissions and refresh UI
permissionManager.updatePermissions(newUser);
```

## API Reference

### PermissionManager Class

#### Constructor

```typescript
new PermissionManager(config: PermissionConfig)
```

Creates a new PermissionManager instance with the specified configuration.

#### hasPermission

```typescript
hasPermission(permission: string): boolean
```

Checks if the user has the specified permission.

#### hasAnyPermission

```typescript
hasAnyPermission(permissions: string[]): boolean
```

Checks if the user has any of the specified permissions.

#### hasAllPermissions

```typescript
hasAllPermissions(permissions: string[]): boolean
```

Checks if the user has all of the specified permissions.

#### canAccessRoute

```typescript
canAccessRoute(path: string): boolean
```

Checks if the user can access the specified route.

#### updateMenuVisibility

```typescript
updateMenuVisibility(): void
```

Updates the visibility of menu items based on the user's permissions.

#### updateElementVisibility

```typescript
updateElementVisibility(): void
```

Updates the visibility of page elements based on the user's permissions.

#### checkCurrentRoute

```typescript
checkCurrentRoute(): void
```

Checks if the user can access the current route and redirects if unauthorized.

#### updatePermissions

```typescript
updatePermissions(newUser: User): void
```

Updates the user's permissions and refreshes the UI.

#### getPermissions

```typescript
getPermissions(): Set<string>
```

Returns the current user's permissions.

#### getUser

```typescript
getUser(): User
```

Returns the current user object.
