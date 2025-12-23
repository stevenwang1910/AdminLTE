// 自定义事件发射器类
class EventEmitter {
  private events: Map<string, Function[]> = new Map();

  on(event: string, listener: Function): void {
    if (!this.events.has(event)) {
      this.events.set(event, []);
    }
    this.events.get(event)!.push(listener);
  }

  emit(event: string, ...args: any[]): void {
    if (this.events.has(event)) {
      this.events.get(event)!.forEach(listener => listener(...args));
    }
  }

  off(event: string, listener: Function): void {
    if (this.events.has(event)) {
      const listeners = this.events.get(event)!;
      const index = listeners.indexOf(listener);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    }
  }
}

/**
 * 用户权限数据结构
 */
interface UserPermission {
  userId: string;
  username: string;
  roles: Role[];
  routes: RoutePermission[];
  menuItems: MenuPermission[];
}

/**
 * 角色数据结构
 */
interface Role {
  roleId: string;
  roleName: string;
  priority: number; // 角色优先级，数值越高优先级越高
}

/**
 * 路由权限数据结构
 */
interface RoutePermission {
  path: string;
  allowed: boolean;
  roles?: string[]; // 允许访问的角色列表（可选，用于更细粒度控制）
}

/**
 * 菜单权限数据结构
 */
interface MenuPermission {
  id: string;
  label: string;
  path?: string;
  allowed: boolean;
  children?: MenuPermission[];
  roles?: string[]; // 允许访问的角色列表（可选，用于更细粒度控制）
}

/**
 * 权限管理配置
 */
interface PermissionConfig {
  defaultRoute: string; // 未授权时的默认路由
  forbiddenRoute: string; // 禁止访问时的路由
  menuSelector: string; // 菜单选择器
  routeChangeEvent?: string; // 路由变化事件名称
}

/**
 * 权限管理类
 */
class PermissionManager extends EventEmitter {
  private _config: PermissionConfig;
  private _userPermission: UserPermission | null = null;
  private _currentRoute: string = '';

  /**
   * 构造函数
   * @param config 权限管理配置
   */
  constructor(config: Partial<PermissionConfig> = {}) {
    super();

    // 默认配置
    this._config = {
      defaultRoute: '/index.html',
      forbiddenRoute: '/403.html',
      menuSelector: '#navigation',
      ...config
    };

    // 监听路由变化
    this._initRouteListener();
  }

  /**
   * 初始化路由监听器
   */
  private _initRouteListener(): void {
    // 监听hash变化
    window.addEventListener('hashchange', () => {
      this._handleRouteChange(window.location.hash.substring(1));
    });

    // 监听popstate事件
    window.addEventListener('popstate', () => {
      this._handleRouteChange(window.location.pathname);
    });

    // 初始路由检查
    this._handleRouteChange(window.location.pathname);
  }

  /**
   * 处理路由变化
   * @param path 新的路由路径
   */
  private _handleRouteChange(path: string): void {
    this._currentRoute = path;

    // 检查路由权限
    if (!this._checkRoutePermission(path)) {
      this._redirectToForbidden();
    }

    // 触发路由变化事件
    this.emit('routeChange', path);
  }

  /**
   * 设置用户权限
   * @param permission 用户权限数据
   */
  setUserPermission(permission: UserPermission): void {
    this._userPermission = permission;

    // 更新菜单可见性
    this._updateMenuVisibility();

    // 检查当前路由权限
    if (!this._checkRoutePermission(this._currentRoute)) {
      this._redirectToForbidden();
    }

    // 触发权限更新事件
    this.emit('permissionUpdated', permission);
  }

  /**
   * 获取当前用户权限
   * @returns 用户权限数据
   */
  getUserPermission(): UserPermission | null {
    return this._userPermission;
  }

  /**
   * 检查路由权限
   * @param path 路由路径
   * @returns 是否允许访问
   */
  _checkRoutePermission(path: string): boolean {
    if (!this._userPermission) {
      return false;
    }

    // 查找路由权限配置
    const routePermission = this._userPermission.routes.find(
      (route) => route.path === path
    );

    // 如果没有配置，默认不允许访问
    if (!routePermission) {
      return false;
    }

    // 检查角色限制
    if (routePermission.roles && routePermission.roles.length > 0) {
      const userRoleIds = this._userPermission.roles.map((role) => role.roleId);
      const hasMatchingRole = routePermission.roles.some((roleId) =>
        userRoleIds.includes(roleId)
      );

      return hasMatchingRole;
    }

    // 返回路由配置的允许状态
    return routePermission.allowed;
  }

  /**
   * 更新菜单可见性
   */
  private _updateMenuVisibility(): void {
    if (!this._userPermission) {
      return;
    }

    const menuElement = document.querySelector(this._config.menuSelector);
    if (!menuElement) {
      console.warn(`Menu element not found with selector: ${this._config.menuSelector}`);
      return;
    }

    // 递归更新菜单项可见性
    this._updateMenuItemVisibility(menuElement, this._userPermission.menuItems);
  }

  /**
   * 递归更新菜单项可见性
   * @param menuElement 菜单DOM元素
   * @param menuPermissions 菜单权限配置
   */
  private _updateMenuItemVisibility(
    menuElement: Element,
    menuPermissions: MenuPermission[]
  ): void {
    const navItems = menuElement.querySelectorAll('.nav-item');

    navItems.forEach((navItem, index) => {
      const menuPermission = menuPermissions[index];
      if (!menuPermission) {
        // 如果没有权限配置，默认隐藏
        navItem.style.display = 'none';
        return;
      }

      // 检查菜单项权限
      const isAllowed = this._checkMenuItemPermission(menuPermission);

      if (isAllowed) {
        navItem.style.display = '';

        // 检查是否有子菜单
        const treeviewMenu = navItem.querySelector('.nav-treeview');
        if (treeviewMenu && menuPermission.children) {
          this._updateMenuItemVisibility(treeviewMenu, menuPermission.children);
        }
      } else {
        navItem.style.display = 'none';
      }
    });
  }

  /**
   * 检查菜单项权限
   * @param menuPermission 菜单项权限配置
   * @returns 是否允许访问
   */
  private _checkMenuItemPermission(menuPermission: MenuPermission): boolean {
    if (!this._userPermission) {
      return false;
    }

    // 检查角色限制
    if (menuPermission.roles && menuPermission.roles.length > 0) {
      const userRoleIds = this._userPermission.roles.map((role) => role.roleId);
      const hasMatchingRole = menuPermission.roles.some((roleId) =>
        userRoleIds.includes(roleId)
      );

      return hasMatchingRole;
    }

    // 返回菜单配置的允许状态
    return menuPermission.allowed;
  }

  /**
   * 检查页面元素权限
   * @param elementId 元素ID
   * @returns 是否允许显示
   */
  checkElementPermission(elementId: string): boolean {
    // 这里可以扩展为更细粒度的元素权限控制
    // 目前简单实现为检查用户是否有任何权限
    return this._userPermission !== null;
  }

  /**
   * 更新页面元素可见性
   * @param elementSelector 元素选择器
   * @param permissionKey 权限键
   */
  updateElementVisibility(elementSelector: string, permissionKey: string): void {
    const elements = document.querySelectorAll(elementSelector);
    const isAllowed = this.checkElementPermission(permissionKey);

    elements.forEach((element) => {
      element.style.display = isAllowed ? '' : 'none';
    });
  }

  /**
   * 重定向到禁止访问页面
   */
  private _redirectToForbidden(): void {
    window.location.href = this._config.forbiddenRoute;
  }

  /**
   * 重定向到默认页面
   */
  redirectToDefault(): void {
    window.location.href = this._config.defaultRoute;
  }
}

// 创建默认实例
export const permissionManager = new PermissionManager();

export default PermissionManager;

export type { UserPermission, Role, RoutePermission, MenuPermission, PermissionConfig };
