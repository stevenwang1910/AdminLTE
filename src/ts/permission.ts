/**
 * --------------------------------------------
 * @file AdminLTE permission.ts
 * @description Role-based permission management system for AdminLTE.
 * @license MIT
 * --------------------------------------------
 */

import { onDOMContentLoaded } from './util/index'

/**
 * ------------------------------------------------------------------------
 * Types Definition
 * ------------------------------------------------------------------------
 */

/**
 * 权限动作枚举
 */
export enum PermissionAction {
  View = 'view',
  Create = 'create',
  Edit = 'edit',
  Delete = 'delete',
  All = '*'
}

/**
 * 路由权限配置
 */
export interface RoutePermission {
  path: string
  name: string
  actions: PermissionAction[]
}

/**
 * 菜单权限配置
 */
export interface MenuPermission {
  key: string
  text: string
  visible: boolean
  actions: PermissionAction[]
  children?: MenuPermission[]
}

/**
 * 元素权限配置
 */
export interface ElementPermission {
  key: string
  visible: boolean
  enabled: boolean
}

/**
 * 角色信息
 */
export interface Role {
  id: string
  name: string
  description?: string
  priority: number
}

/**
 * 用户权限完整结构
 */
export interface UserPermissions {
  user: {
    id: string
    username: string
    avatar?: string
  }
  roles: Role[]
  routes: RoutePermission[]
  menus: MenuPermission[]
  elements: ElementPermission[]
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
const ATTR_PERMISSION_KEY = 'data-permission-key'
const ATTR_PERMISSION_ACTION = 'data-permission-action'

/**
 * ------------------------------------------------------------------------
 * Class Definition
 * ====================================================
 */

export class PermissionManager {
  private _permissions: UserPermissions | null = null
  private _routeGuardEnabled = true

  constructor() {
    this._init()
  }

  /**
   * 初始化权限管理器
   */
  private _init(): void {
    // 监听路由变化（hash模式）
    if (window.location.hash) {
      window.addEventListener('hashchange', () => this._checkRoutePermission())
    } else {
      // 普通路由监听
      this._checkRoutePermission()
    }
  }

  /**
   * 加载用户权限
   * @param permissions 用户权限数据
   */
  loadPermissions(permissions: UserPermissions): void {
    this._permissions = permissions
    this._updateMenuPermissions()
    this._updateElementPermissions()
    this._checkRoutePermission()
    
    // 触发权限更新事件
    const event = new Event(EVENT_PERMISSION_UPDATED)
    document.dispatchEvent(event)
  }

  /**
   * 获取当前用户权限
   */
  getPermissions(): UserPermissions | null {
    return this._permissions
  }

  /**
   * 检查是否拥有指定权限
   * @param key 权限Key
   * @param action 权限动作
   */
  hasPermission(key: string, action: PermissionAction = PermissionAction.View): boolean {
    if (!this._permissions) {
      return false
    }

    // 检查路由权限
    const routePermission = this._permissions.routes.find(r => r.path === key)
    if (routePermission) {
      return routePermission.actions.includes(PermissionAction.All) || routePermission.actions.includes(action)
    }

    // 检查菜单权限
    const hasMenuPermission = this._checkMenuPermission(this._permissions.menus, key, action)
    if (hasMenuPermission) {
      return true
    }

    // 检查元素权限
    const elementPermission = this._permissions.elements.find(e => e.key === key)
    if (elementPermission) {
      return action === PermissionAction.View ? elementPermission.visible : elementPermission.enabled
    }

    return false
  }

  /**
   * 递归检查菜单权限
   */
  private _checkMenuPermission(menus: MenuPermission[], key: string, action: PermissionAction): boolean {
    for (const menu of menus) {
      if (menu.key === key) {
        return menu.visible && (menu.actions.includes(PermissionAction.All) || menu.actions.includes(action))
      }
      if (menu.children && menu.children.length > 0) {
        const found = this._checkMenuPermission(menu.children, key, action)
        if (found) {
          return true
        }
      }
    }
    return false
  }

  /**
   * 更新菜单权限可见性
   */
  private _updateMenuPermissions(): void {
    if (!this._permissions) {
      return
    }

    const menuItems = document.querySelectorAll<HTMLElement>(SELECTOR_MENU_ITEM)
    
    menuItems.forEach(item => {
      const permissionKey = item.getAttribute(ATTR_PERMISSION_KEY) || item.querySelector(SELECTOR_MENU_LINK)?.getAttribute(ATTR_PERMISSION_KEY)
      
      if (permissionKey) {
        const hasPermission = this.hasPermission(permissionKey)
        item.style.display = hasPermission ? '' : 'none'
        
        // 如果是父菜单，控制展开状态
        const treeview = item.querySelector('.nav-treeview')
        if (treeview && !hasPermission) {
          item.classList.remove('menu-open')
        }
      }
    })
  }

  /**
   * 更新页面元素权限
   */
  private _updateElementPermissions(): void {
    if (!this._permissions) {
      return
    }

    // 查找所有带有权限标记的元素
    const elements = document.querySelectorAll<HTMLElement>(`[${ATTR_PERMISSION_KEY}]`)
    
    elements.forEach(element => {
      const permissionKey = element.getAttribute(ATTR_PERMISSION_KEY)
      const permissionAction = (element.getAttribute(ATTR_PERMISSION_ACTION) as PermissionAction) || PermissionAction.View
      
      if (permissionKey) {
        const hasPermission = this.hasPermission(permissionKey, permissionAction)
        
        if (permissionAction === PermissionAction.View) {
          element.style.display = hasPermission ? '' : 'none'
        } else {
          element.disabled = !hasPermission
          if (!hasPermission) {
            element.classList.add('disabled')
          } else {
            element.classList.remove('disabled')
          }
        }
      }
    })
  }

  /**
   * 检查当前路由权限
   */
  private _checkRoutePermission(): void {
    if (!this._permissions || !this._routeGuardEnabled) {
      return
    }

    const currentPath = window.location.pathname
    const allowedRoutes = this._permissions.routes.filter(r => r.actions.includes(PermissionAction.View) || r.actions.includes(PermissionAction.All))
    
    const isAllowed = allowedRoutes.some(r => {
      // 精确匹配或通配符匹配
      if (r.path === '*') return true
      if (r.path.endsWith('*')) {
        const basePath = r.path.slice(0, -1)
        return currentPath.startsWith(basePath)
      }
      return currentPath === r.path
    })

    if (!isAllowed) {
      this._handleUnauthorizedRoute()
    }
  }

  /**
   * 处理未授权路由访问
   */
  private _handleUnauthorizedRoute(): void {
    // 可以自定义重定向逻辑
    const redirectUrl = this._permissions?.routes.find(r => r.path === '/403')?.path || '/403.html'
    
    if (window.location.pathname !== redirectUrl) {
      console.warn('Access denied: You don\'t have permission to access this page')
      window.location.href = redirectUrl
    }
  }

  /**
   * 启用/禁用路由守卫
   */
  setRouteGuardEnabled(enabled: boolean): void {
    this._routeGuardEnabled = enabled
  }

  /**
   * 合并多个角色权限（按优先级）
   */
  mergeRolePermissions(rolesPermissions: UserPermissions[]): UserPermissions {
    if (rolesPermissions.length === 0) {
      throw new Error('No permissions to merge')
    }

    // 按角色优先级排序，高优先级在前
    rolesPermissions.sort((a, b) => {
      const aPriority = a.roles.reduce((max, role) => Math.max(max, role.priority), 0)
      const bPriority = b.roles.reduce((max, role) => Math.max(max, role.priority), 0)
      return bPriority - aPriority
    })

    // 合并权限
    const merged = { ...rolesPermissions[0] }
    
    for (let i = 1; i < rolesPermissions.length; i++) {
      const perm = rolesPermissions[i]
      
      // 合并路由权限
      perm.routes.forEach(route => {
        const existing = merged.routes.find(r => r.path === route.path)
        if (existing) {
          // 合并动作，去重
          const combinedActions = [...new Set([...existing.actions, ...route.actions])]
          existing.actions = combinedActions
        } else {
          merged.routes.push(route)
        }
      })

      // 合并菜单权限
      merged.menus = this._mergeMenuPermissions(merged.menus, perm.menus)
      
      // 合并元素权限
      perm.elements.forEach(element => {
        const existing = merged.elements.find(e => e.key === element.key)
        if (existing) {
          existing.visible = existing.visible || element.visible
          existing.enabled = existing.enabled || element.enabled
        } else {
          merged.elements.push(element)
        }
      })
    }

    return merged
  }

  /**
   * 递归合并菜单权限
   */
  private _mergeMenuPermissions(target: MenuPermission[], source: MenuPermission[]): MenuPermission[] {
    const merged = [...target]
    
    source.forEach(sourceMenu => {
      const existing = merged.find(m => m.key === sourceMenu.key)
      
      if (existing) {
        existing.visible = existing.visible || sourceMenu.visible
        existing.actions = [...new Set([...existing.actions, ...sourceMenu.actions])]
        
        if (existing.children && sourceMenu.children) {
          existing.children = this._mergeMenuPermissions(existing.children, sourceMenu.children)
        } else if (sourceMenu.children) {
          existing.children = sourceMenu.children
        }
      } else {
        merged.push(sourceMenu)
      }
    })
    
    return merged
  }
}

/**
 * ------------------------------------------------------------------------
 * Data API
 * ------------------------------------------------------------------------
 */

const Permission = new PermissionManager()

onDOMContentLoaded(() => {
  // 尝试从全局变量加载权限
  // @ts-ignore
  if (window.userPermissions) {
    // @ts-ignore
    Permission.loadPermissions(window.userPermissions)
  }
})

export default Permission