/**
 * --------------------------------------------
 * @file AdminLTE permission.ts
 * @description Permission management system for AdminLTE.
 * @license MIT
 * --------------------------------------------
 */

import {
  onDOMContentLoaded
} from './util/index'

/**
 * ------------------------------------------------------------------------
 * Constants
 * ------------------------------------------------------------------------
 */

const CLASS_NAME_HIDDEN = 'd-none'


const SELECTOR_NAV_ITEM = '.nav-item'
const SELECTOR_NAV_LINK = '.nav-link'
const SELECTOR_NAV_TREEVIEW = '.nav-treeview'
const SELECTOR_PERMISSION_REQUIRED = '[data-permission-required]'

/**
 * ------------------------------------------------------------------------
 * Type Definitions
 * ------------------------------------------------------------------------
 */

export type PermissionAction = 'view' | 'create' | 'edit' | 'delete' | 'export' | 'import'
export type PermissionResource = string
export type Permission = { action: PermissionAction; resource: PermissionResource }
export type Route = { path: string; name: string; permissions?: Permission[] }
export type MenuItem = { text: string; icon?: string; url?: string; permissions?: Permission[]; children?: MenuItem[] }

export interface UserPermission {
  user: {
    id: number
    username: string
    email: string
    fullName: string
  }
  roles: string[]
  permissions: Permission[]
  routes: Route[]
  menus: MenuItem[]
}

/**
 * ------------------------------------------------------------------------
 * Class Definition
 * ------------------------------------------------------------------------
 */

class PermissionManager {
  private permissions: Permission[] = []
  private routes: Route[] = []
  private menus: MenuItem[] = []
  private currentPath: string = ''

  constructor() {
    this.currentPath = globalThis.location.pathname
  }

  /**
   * Initialize the permission manager with user permissions
   * @param userPermission - User permission data
   */
  init(userPermission: UserPermission): void {
    this.permissions = userPermission.permissions
    this.routes = userPermission.routes
    this.menus = userPermission.menus

    this.checkCurrentRouteAccess()
    this.updateMenuVisibility()
    this.updateElementVisibility()
  }

  /**
   * Check if the user has permission to access a specific resource with a specific action
   * @param action - Permission action
   * @param resource - Permission resource
   * @returns boolean - True if the user has permission, false otherwise
   */
  hasPermission(action: PermissionAction, resource: PermissionResource): boolean {
    return this.permissions.some(perm => perm.action === action && perm.resource === resource)
  }

  /**
   * Check if the user has any of the specified permissions
   * @param permissions - Array of permissions to check
   * @returns boolean - True if the user has any of the permissions, false otherwise
   */
  hasAnyPermission(permissions: Permission[]): boolean {
    return permissions.some(perm => this.hasPermission(perm.action, perm.resource))
  }

  /**
   * Check if the user has permission to access the current route
   */
  private checkCurrentRouteAccess(): void {
    const currentRoute = this.routes.find(route => route.path === this.currentPath)

    if (currentRoute?.permissions) {
      const hasAccess = this.hasAnyPermission(currentRoute.permissions)

      if (!hasAccess) {
        this.handleUnauthorizedAccess()
      }
    }
  }

  /**
   * Handle unauthorized access to a route
   */
  private handleUnauthorizedAccess(): void {
    // You can customize this behavior to show a 404 page, redirect to login, etc.
    alert('You do not have permission to access this page.')
    globalThis.location.href = '/'
  }

  /**
   * Update menu visibility based on user permissions
   */
  private updateMenuVisibility(): void {
    const navItems = document.querySelectorAll<HTMLElement>(SELECTOR_NAV_ITEM)

    navItems.forEach(item => {
      const navLink = item.querySelector<HTMLElement>(SELECTOR_NAV_LINK)
      const routePath = navLink?.getAttribute('href')

      if (routePath) {
        const route = this.routes.find(r => r.path === routePath)

        if (route?.permissions) {
          const hasAccess = this.hasAnyPermission(route.permissions)

          item.classList.toggle(CLASS_NAME_HIDDEN, !hasAccess);
        }
      }

      // Check for nested menus
      const treeview = item.querySelector<HTMLElement>(SELECTOR_NAV_TREEVIEW)
      if (treeview) {
        const childItems = treeview.querySelectorAll<HTMLElement>(SELECTOR_NAV_ITEM)
        const hasVisibleChildren = Array.from(childItems).some(child => !child.classList.contains(CLASS_NAME_HIDDEN))

        if (!hasVisibleChildren) {
          item.classList.add(CLASS_NAME_HIDDEN)
        }
      }
    })
  }

  /**
   * Update element visibility based on data-permission-required attribute
   */
  private updateElementVisibility(): void {
    const elements = document.querySelectorAll<HTMLElement>(SELECTOR_PERMISSION_REQUIRED)

    elements.forEach(element => {
      const permissionStr = element.getAttribute('data-permission-required')

      if (permissionStr) {
        try {
          const permissions: Permission[] = JSON.parse(permissionStr)
          const hasAccess = this.hasAnyPermission(permissions)

          element.classList.toggle(CLASS_NAME_HIDDEN, !hasAccess);
        } catch (error) {
          console.error('Invalid permission format:', error)
        }
      }
    })
  }

  /**
   * Update permissions dynamically without refreshing the page
   * @param userPermission - New user permission data
   */
  updatePermissions(userPermission: UserPermission): void {
    this.init(userPermission)
    this.updateMenuVisibility()
    this.updateElementVisibility()
  }

  /**
   * Get the current user permissions
   * @returns UserPermission - Current user permissions
   */
  getCurrentPermissions(): UserPermission {
    return {
      user: { id: 0, username: '', email: '', fullName: '' },
      roles: [],
      permissions: this.permissions,
      routes: this.routes,
      menus: this.menus
    }
  }
}

/**
 * ------------------------------------------------------------------------
 * Data Api implementation
 * ------------------------------------------------------------------------
 */

let permissionManager: PermissionManager | null = null

onDOMContentLoaded(() => {
  permissionManager = new PermissionManager()
})

/**
 * ------------------------------------------------------------------------
 * Export
 * ------------------------------------------------------------------------
 */

export const initPermissions = (userPermission: UserPermission): void => {
  if (permissionManager) {
    permissionManager.init(userPermission)
  }
}

export const updatePermissions = (userPermission: UserPermission): void => {
  if (permissionManager) {
    permissionManager.updatePermissions(userPermission)
  }
}

export const hasPermission = (action: PermissionAction, resource: PermissionResource): boolean => {
  if (permissionManager) {
    return permissionManager.hasPermission(action, resource)
  }
  return false
}

export const hasAnyPermission = (permissions: Permission[]): boolean => {
  if (permissionManager) {
    return permissionManager.hasAnyPermission(permissions)
  }
  return false
}

export default PermissionManager
