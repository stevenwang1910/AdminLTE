# AdminLTE Permission Management System Documentation

## Overview

This documentation describes the permission management system for AdminLTE, which provides role-based access control for menus, routes, and page elements.

## Permission JSON Structure

The permission system uses a standard JSON structure to define user permissions:

```json
{
  "user": {
    "id": 1,
    "username": "admin",
    "email": "admin@example.com",
    "fullName": "Admin User"
  },
  "roles": ["admin", "editor"],
  "permissions": [
    { "action": "view", "resource": "dashboard" },
    { "action": "view", "resource": "users" },
    { "action": "create", "resource": "users" },
    { "action": "edit", "resource": "users" },
    { "action": "delete", "resource": "users" },
    { "action": "view", "resource": "settings" },
    { "action": "edit", "resource": "settings" }
  ],
  "routes": [
    { "path": "/", "name": "Dashboard", "permissions": [{ "action": "view", "resource": "dashboard" }] },
    { "path": "/users", "name": "Users", "permissions": [{ "action": "view", "resource": "users" }] },
    { "path": "/settings", "name": "Settings", "permissions": [{ "action": "view", "resource": "settings" }] }
  ],
  "menus": [
    {
      "text": "Dashboard",
      "icon": "fas fa-tachometer-alt",
      "url": "/",
      "permissions": [{ "action": "view", "resource": "dashboard" }]
    },
    {
      "text": "Users",
      "icon": "fas fa-users",
      "url": "/users",
      "permissions": [{ "action": "view", "resource": "users" }],
      "children": [
        { "text": "List", "url": "/users", "permissions": [{ "action": "view", "resource": "users" }] },
        { "text": "Create", "url": "/users/create", "permissions": [{ "action": "create", "resource": "users" }] }
      ]
    },
    {
      "text": "Settings",
      "icon": "fas fa-cog",
      "url": "/settings",
      "permissions": [{ "action": "view", "resource": "settings" }]
    }
  ]
}
```

## Key Components

### User Object
- Contains basic user information including id, username, email, and fullName.

### Roles Array
- Lists the roles assigned to the user (e.g., "admin", "editor", "viewer").

### Permissions Array
- Defines specific permissions granted to the user.
- Each permission has an `action` (view, create, edit, delete, export, import) and a `resource` (e.g., "dashboard", "users").

### Routes Array
- Defines all available routes in the application.
- Each route has a `path`, `name`, and optional `permissions` array.
- If `permissions` are specified, the user must have at least one of them to access the route.

### Menus Array
- Defines the application menu structure.
- Each menu item has a `text`, optional `icon`, optional `url`, optional `permissions` array, and optional `children` array.
- If `permissions` are specified, the user must have at least one of them to see the menu item.
- Nested menus (children) inherit permissions from parent menus unless explicitly specified.

## Usage

### Initialization

To initialize the permission system, call `initPermissions()` with the user permission data:

```javascript
import { initPermissions } from './src/ts/adminlte.js'

// Fetch user permissions from API or load from local storage
const userPermissions = {
  // Permission data here...
}

initPermissions(userPermissions)
```

### Dynamic Updates

To update permissions without refreshing the page, call `updatePermissions()` with the new permission data:

```javascript
import { updatePermissions } from './src/ts/adminlte.js'

// Fetch updated permissions from API
const newPermissions = {
  // Updated permission data here...
}

updatePermissions(newPermissions)
```

### Checking Permissions

To check if a user has a specific permission, use the `hasPermission()` function:

```javascript
import { hasPermission } from './src/ts/adminlte.js'

const canViewUsers = hasPermission('view', 'users')
const canEditUsers = hasPermission('edit', 'users')
```

To check if a user has any of the specified permissions, use the `hasAnyPermission()` function:

```javascript
import { hasAnyPermission } from './src/ts/adminlte.js'

const canManageUsers = hasAnyPermission([
  { action: 'create', resource: 'users' },
  { action: 'edit', resource: 'users' },
  { action: 'delete', resource: 'users' }
])
```

### Page Element Visibility

To control the visibility of page elements based on permissions, use the `data-permission-required` attribute:

```html
<!-- Show element if user has 'create' permission for 'users' -->
<button data-permission-required='[{"action":"create","resource":"users"}]'>
  Create User
</button>

<!-- Show element if user has any of the specified permissions -->
<div data-permission-required='[{"action":"edit","resource":"users"},{"action":"delete","resource":"users"}]'>
  User Management Actions
</div>
```

## Features

- **Dynamic UI Updates**: Permissions can be updated without refreshing the page.
- **Route Access Control**: Unauthorized users are prevented from accessing specific routes.
- **Menu Visibility**: Menu items are automatically hidden if the user doesn't have the required permissions.
- **Element Visibility**: Page elements can be conditionally shown/hidden based on permissions.
- **Multi-role Support**: Supports multiple roles and permission merging.
- **Fine-grained Control**: Provides control at the action level (view, create, edit, delete, etc.).

## Customization

You can customize the behavior of the permission system by modifying the following methods in the `PermissionManager` class:

- `handleUnauthorizedAccess()`: Customize how unauthorized access is handled.
- `updateMenuVisibility()`: Customize how menu visibility is updated.
- `updateElementVisibility()`: Customize how element visibility is updated.

## Examples

### Basic Example

```javascript
// Initialize with user permissions
initPermissions({
  user: { id: 1, username: 'user', email: 'user@example.com', fullName: 'Regular User' },
  roles: ['viewer'],
  permissions: [{ action: 'view', resource: 'dashboard' }],
  routes: [{ path: '/', name: 'Dashboard', permissions: [{ action: 'view', resource: 'dashboard' }] }],
  menus: [{ text: 'Dashboard', icon: 'fas fa-tachometer-alt', url: '/', permissions: [{ action: 'view', resource: 'dashboard' }] }]
})
```

### Advanced Example

```javascript
// Check permissions before performing an action
if (hasPermission('delete', 'users')) {
  // Delete user logic here...
} else {
  alert('You do not have permission to delete users.')
}
```

## Conclusion

The AdminLTE permission management system provides a flexible and powerful way to control access to your application. By using the standard JSON structure and the provided API, you can easily implement role-based access control for your menus, routes, and page elements.