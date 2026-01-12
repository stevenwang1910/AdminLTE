/**
 * --------------------------------------------
 * @file AdminLTE permission.ts
 * @description Permission management system for AdminLTE.
 * @license MIT
 * --------------------------------------------
 */

import { onDOMContentLoaded } from './util/index.js'

/**
 * ------------------------------------------------------------------------
 * Types
 * ------------------------------------------------------------------------
 */

export type Permission = string

export type Role = {
  id: string
  name: string
  permissions: Permission[]
}

export type User = {
  id: string
  name: string
  email: string
  roles: Role[]
  permissions: Permission[]
}

export type RoutePermission = {
  path: string
  permissions: Permission[]
}

export type MenuItem = {
  id: string
  text: string
  url: string
  icon?: string
  permissions: Permission[]
  children?: MenuItem[]
}

export type PermissionConfig = {
  user: User
  routes: RoutePermission[]
  menu: MenuItem[]
  unauthorizedRedirect: string
  permissionDeniedMessage: string
}

/**
 * ------------------------------------------------------------------------
 * Constants
 * ------------------------------------------------------------------------
 */

const DATA_KEY = 'lte.permission'
const EVENT_KEY = `.${DATA_KEY}`
const EVENT_PERMISSION_UPDATED = `permissionUpdated${EVENT_KEY}`

const SELECTOR_MENU_ITEM = '.nav-item'
const SELECTOR_MENU_LINK = '.nav-link'
const SELECTOR_DATA_PERMISSION = '[data-lte-permission]'
const SELECTOR_DATA_PERMISSION_EXCLUDE = '[data-lte-permission-exclude]'

/**
 * Class Definition
 * ====================================================
 */

class PermissionManager {
  private _config: PermissionConfig
  private _userPermissions: Set<string>

  constructor(config: PermissionConfig) {
    this._config = config
    this._userPermissions = this._mergeUserPermissions(config.user)
  }

  /**
   * Merge permissions from user and user's roles
   */
  private _mergeUserPermissions(user: User): Set<string> {
    const permissions = new Set<string>()

    // Add user's direct permissions
    user.permissions.forEach(permission => permissions.add(permission))

    // Add permissions from user's roles
    user.roles.forEach(role => {
      role.permissions.forEach(permission => permissions.add(permission))
    })

    return permissions
  }

  /**
   * Check if user has a specific permission
   */
  hasPermission(permission: Permission): boolean {
    return this._userPermissions.has(permission)
  }

  /**
   * Check if user has any of the specified permissions
   */
  hasAnyPermission(permissions: Permission[]): boolean {
    return permissions.some(permission => this._userPermissions.has(permission))
  }

  /**
   * Check if user has all of the specified permissions
   */
  hasAllPermissions(permissions: Permission[]): boolean {
    return permissions.every(permission => this._userPermissions.has(permission))
  }

  /**
   * Check if user can access a specific route
   */
  canAccessRoute(path: string): boolean {
    const routePermission = this._config.routes.find(route => route.path === path)
    if (!routePermission) {
      // If no permission is required for this route, allow access
      return true
    }
    return this.hasAnyPermission(routePermission.permissions)
  }

  /**
   * Filter menu items based on user permissions
   */
  filterMenuItems(menuItems: MenuItem[]): MenuItem[] {
    return menuItems
      .filter(item => {
        // Check if user has any of the required permissions for this item
        if (item.permissions.length === 0) {
          return true
        }
        return this.hasAnyPermission(item.permissions)
      })
      .map(item => ({
        ...item,
        children: item.children ? this.filterMenuItems(item.children) : undefined
      }))
      .filter(item => {
        // Remove items with no children if they had children before filtering
        return !(item.children && item.children.length === 0)
      })
  }

  /**
   * Update menu visibility based on user permissions
   */
  updateMenuVisibility(): void {
    const menuItems = document.querySelectorAll(SELECTOR_MENU_ITEM)

    menuItems.forEach(item => {
      const menuLink = item.querySelector(SELECTOR_MENU_LINK) as HTMLElement
      if (!menuLink) return

      // Get permissions from data attribute
      const permissionsAttr = menuLink.dataset.ltePermission
      const permissions = permissionsAttr ? permissionsAttr.split(',').map(p => p.trim()) : []

      // Check if user has any of the required permissions
      const hasAccess = permissions.length === 0 || this.hasAnyPermission(permissions)

      // Show or hide the menu item
      const menuItemElement = item as HTMLElement
      if (hasAccess) {
        menuItemElement.style.display = ''
      } else {
        menuItemElement.style.display = 'none'
      }
    })

    // Dispatch event to notify that permissions have been updated
    const event = new Event(EVENT_PERMISSION_UPDATED)
    document.dispatchEvent(event)
  }

  /**
   * Update page elements visibility based on user permissions
   */
  updateElementVisibility(): void {
    // Show/hide elements based on permissions
    const permissionElements = document.querySelectorAll(SELECTOR_DATA_PERMISSION)
    permissionElements.forEach(element => {
      const htmlElement = element as HTMLElement
      const permissionsAttr = htmlElement.dataset.ltePermission
      const permissions = permissionsAttr ? permissionsAttr.split(',').map(p => p.trim()) : []

      const hasAccess = permissions.length === 0 || this.hasAnyPermission(permissions)
      htmlElement.style.display = hasAccess ? '' : 'none'
    })

    // Hide elements based on excluded permissions
    const excludeElements = document.querySelectorAll(SELECTOR_DATA_PERMISSION_EXCLUDE)
    excludeElements.forEach(element => {
      const htmlElement = element as HTMLElement
      const permissionsAttr = htmlElement.dataset.ltePermissionExclude
      const permissions = permissionsAttr ? permissionsAttr.split(',').map(p => p.trim()) : []

      const hasExcludedPermission = permissions.length > 0 && this.hasAnyPermission(permissions)
      htmlElement.style.display = hasExcludedPermission ? 'none' : ''
    })
  }

  /**
   * Check current route access and redirect if unauthorized
   */
  checkCurrentRoute(): void {
    const currentPath = window.location.pathname
    if (!this.canAccessRoute(currentPath)) {
      // Show permission denied message
      alert(this._config.permissionDeniedMessage)
      // Redirect to unauthorized page
      window.location.href = this._config.unauthorizedRedirect
    }
  }

  /**
   * Update user permissions and refresh UI
   */
  updatePermissions(newUser: User): void {
    this._config.user = newUser
    this._userPermissions = this._mergeUserPermissions(newUser)
    this.updateMenuVisibility()
    this.updateElementVisibility()
    this.checkCurrentRoute()
  }

  /**
   * Get current user permissions
   */
  getPermissions(): Set<string> {
    return new Set(this._userPermissions)
  }

  /**
   * Get current user
   */
  getUser(): User {
    return this._config.user
  }
}

/**
 * ------------------------------------------------------------------------
 * Data Api implementation
 * ------------------------------------------------------------------------
 */

// Declare global types for window
interface Window {
  ltePermissionConfig?: PermissionConfig
  ltePermissionManager?: PermissionManager
}

onDOMContentLoaded(() => {
  // Check if permission configuration is available in window
  if (window.ltePermissionConfig) {
    const permissionManager = new PermissionManager(window.ltePermissionConfig)

    // Update UI based on permissions
    permissionManager.updateMenuVisibility()
    permissionManager.updateElementVisibility()

    // Check current route access
    permissionManager.checkCurrentRoute()

    // Store permission manager in window for global access
    window.ltePermissionManager = permissionManager
  }
})

export default PermissionManager
