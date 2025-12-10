/**
 * --------------------------------------------
 * @file permission-example.ts
 * @description Example permission configuration for AdminLTE Permission System.
 * @license MIT
 * --------------------------------------------
 */

import { UserPermissions, PermissionAction } from '../permission'

/**
 * 管理员权限示例
 */
export const adminPermissions: UserPermissions = {
  user: {
    id: '1',
    username: 'admin',
    avatar: 'dist/assets/img/user1-128x128.jpg'
  },
  roles: [
    {
      id: 'role_admin',
      name: 'Administrator',
      description: 'Full system access',
      priority: 100
    }
  ],
  routes: [
    { path: '/', name: 'Dashboard', actions: [PermissionAction.All] },
    { path: '/index.html', name: 'Dashboard v1', actions: [PermissionAction.All] },
    { path: '/index2.html', name: 'Dashboard v2', actions: [PermissionAction.All] },
    { path: '/index3.html', name: 'Dashboard v3', actions: [PermissionAction.All] },
    { path: '/generate/*', name: 'Theme Generator', actions: [PermissionAction.All] },
    { path: '/widgets/*', name: 'Widgets', actions: [PermissionAction.All] },
    { path: '/layout/*', name: 'Layout Options', actions: [PermissionAction.All] },
    { path: '/UI/*', name: 'UI Elements', actions: [PermissionAction.All] },
    { path: '/forms/*', name: 'Forms', actions: [PermissionAction.All] },
    { path: '/tables/*', name: 'Tables', actions: [PermissionAction.All] },
    { path: '/examples/*', name: 'Examples', actions: [PermissionAction.All] },
    { path: '/docs/*', name: 'Documentation', actions: [PermissionAction.All] }
  ],
  menus: [
    {
      key: 'dashboard',
      text: 'Dashboard',
      visible: true,
      actions: [PermissionAction.All],
      children: [
        { key: 'dashboard_v1', text: 'Dashboard v1', visible: true, actions: [PermissionAction.View] },
        { key: 'dashboard_v2', text: 'Dashboard v2', visible: true, actions: [PermissionAction.View] },
        { key: 'dashboard_v3', text: 'Dashboard v3', visible: true, actions: [PermissionAction.View] }
      ]
    },
    { key: 'theme', text: 'Theme', visible: true, actions: [PermissionAction.All] },
    {
      key: 'widgets',
      text: 'Widgets',
      visible: true,
      actions: [PermissionAction.All],
      children: [
        { key: 'small_box', text: 'Small Box', visible: true, actions: [PermissionAction.View] },
        { key: 'info_box', text: 'Info Box', visible: true, actions: [PermissionAction.View] },
        { key: 'cards', text: 'Cards', visible: true, actions: [PermissionAction.View] }
      ]
    },
    {
      key: 'layout',
      text: 'Layout',
      visible: true,
      actions: [PermissionAction.All],
      children: [
        { key: 'layout_unfixed', text: 'Unfixed Sidebar', visible: true, actions: [PermissionAction.View] },
        { key: 'layout_fixed', text: 'Fixed Sidebar', visible: true, actions: [PermissionAction.View] },
        { key: 'layout_header', text: 'Fixed Header', visible: true, actions: [PermissionAction.View] }
      ]
    },
    {
      key: 'ui',
      text: 'UI Elements',
      visible: true,
      actions: [PermissionAction.All],
      children: [
        { key: 'ui_general', text: 'General', visible: true, actions: [PermissionAction.View] },
        { key: 'ui_icons', text: 'Icons', visible: true, actions: [PermissionAction.View] },
        { key: 'ui_timeline', text: 'Timeline', visible: true, actions: [PermissionAction.View] }
      ]
    },
    {
      key: 'forms',
      text: 'Forms',
      visible: true,
      actions: [PermissionAction.All],
      children: [
        { key: 'forms_general', text: 'General Forms', visible: true, actions: [PermissionAction.View] }
      ]
    },
    {
      key: 'tables',
      text: 'Tables',
      visible: true,
      actions: [PermissionAction.All],
      children: [
        { key: 'tables_simple', text: 'Simple Tables', visible: true, actions: [PermissionAction.View] }
      ]
    },
    {
      key: 'examples',
      text: 'Examples',
      visible: true,
      actions: [PermissionAction.All],
      children: [
        { key: 'example_login', text: 'Login', visible: true, actions: [PermissionAction.View] },
        { key: 'example_register', text: 'Register', visible: true, actions: [PermissionAction.View] },
        { key: 'example_lockscreen', text: 'Lockscreen', visible: true, actions: [PermissionAction.View] }
      ]
    },
    {
      key: 'docs',
      text: 'Documentation',
      visible: true,
      actions: [PermissionAction.All],
      children: [
        { key: 'docs_intro', text: 'Introduction', visible: true, actions: [PermissionAction.View] },
        { key: 'docs_layout', text: 'Layout', visible: true, actions: [PermissionAction.View] }
      ]
    }
  ],
  elements: [
    { key: 'btn_create_user', visible: true, enabled: true },
    { key: 'btn_edit_user', visible: true, enabled: true },
    { key: 'btn_delete_user', visible: true, enabled: true },
    { key: 'btn_import_data', visible: true, enabled: true },
    { key: 'section_settings', visible: true, enabled: true }
  ]
}

/**
 * 普通用户权限示例
 */
export const userPermissions: UserPermissions = {
  user: {
    id: '2',
    username: 'user',
    avatar: 'dist/assets/img/user2-160x160.jpg'
  },
  roles: [
    {
      id: 'role_user',
      name: 'User',
      description: 'Limited system access',
      priority: 50
    }
  ],
  routes: [
    { path: '/', name: 'Dashboard', actions: [PermissionAction.View] },
    { path: '/index.html', name: 'Dashboard v1', actions: [PermissionAction.View] },
    { path: '/UI/*', name: 'UI Elements', actions: [PermissionAction.View] },
    { path: '/examples/profile.html', name: 'User Profile', actions: [PermissionAction.All] }
  ],
  menus: [
    {
      key: 'dashboard',
      text: 'Dashboard',
      visible: true,
      actions: [PermissionAction.View],
      children: [
        { key: 'dashboard_v1', text: 'Dashboard v1', visible: true, actions: [PermissionAction.View] },
        { key: 'dashboard_v2', text: 'Dashboard v2', visible: false, actions: [PermissionAction.View] },
        { key: 'dashboard_v3', text: 'Dashboard v3', visible: false, actions: [PermissionAction.View] }
      ]
    },
    {
      key: 'ui',
      text: 'UI Elements',
      visible: true,
      actions: [PermissionAction.View],
      children: [
        { key: 'ui_general', text: 'General', visible: true, actions: [PermissionAction.View] },
        { key: 'ui_icons', text: 'Icons', visible: false, actions: [PermissionAction.View] },
        { key: 'ui_timeline', text: 'Timeline', visible: false, actions: [PermissionAction.View] }
      ]
    }
  ],
  elements: [
    { key: 'btn_create_user', visible: false, enabled: false },
    { key: 'btn_edit_user', visible: true, enabled: true },
    { key: 'btn_delete_user', visible: false, enabled: false },
    { key: 'btn_import_data', visible: false, enabled: false },
    { key: 'section_settings', visible: false, enabled: false }
  ]
}

/**
 * 访客权限示例
 */
export const guestPermissions: UserPermissions = {
  user: {
    id: '3',
    username: 'guest'
  },
  roles: [
    {
      id: 'role_guest',
      name: 'Guest',
      description: 'Read-only access',
      priority: 10
    }
  ],
  routes: [
    { path: '/examples/login.html', name: 'Login', actions: [PermissionAction.View] },
    { path: '/examples/register.html', name: 'Register', actions: [PermissionAction.View] }
  ],
  menus: [],
  elements: [
    { key: 'btn_create_user', visible: false, enabled: false },
    { key: 'btn_edit_user', visible: false, enabled: false },
    { key: 'btn_delete_user', visible: false, enabled: false },
    { key: 'btn_import_data', visible: false, enabled: false },
    { key: 'section_settings', visible: false, enabled: false }
  ]
}