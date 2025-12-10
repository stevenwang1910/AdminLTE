# AdminLTE 权限管理系统

## 概述

这是一个基于角色的客户端路由与菜单可见性权限管理系统，专为AdminLTE框架设计。该系统提供了细粒度的权限控制，支持动态UI更新、多角色权限合并和路由守卫功能。

## 功能特性

1.  **灵活的权限结构**: 支持路由权限、菜单权限和页面元素权限的细粒度控制
2.  **动态UI更新**: 权限变更时无需刷新页面即可更新菜单和元素可见性
3.  **路由守卫**: 自动拦截未授权用户访问受保护页面
4.  **多角色支持**: 支持多角色权限合并与优先级处理
5.  **易于集成**: 无缝集成到AdminLTE框架中

## 快速开始

### 1. 引入权限系统

权限系统已集成到AdminLTE核心库中，只需确保在页面中引入AdminLTE脚本：

```html
<script src="dist/js/adminlte.js"></script>
```

### 2. 定义权限数据

创建用户权限JSON对象，按照以下标准结构定义：

```typescript
const userPermissions = {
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
    { path: '/', name: 'Dashboard', actions: ['*'] },
    { path: '/index.html', name: 'Dashboard v1', actions: ['view', 'edit'] }
  ],
  menus: [
    {
      key: 'dashboard',
      text: 'Dashboard',
      visible: true,
      actions: ['*'],
      children: [
        { key: 'dashboard_v1', text: 'Dashboard v1', visible: true, actions: ['view'] }
      ]
    }
  ],
  elements: [
    { key: 'btn_create_user', visible: true, enabled: true }
  ]
}
```

### 3. 加载权限

```javascript
// 方式1: 全局变量自动加载
window.userPermissions = userPermissions;

// 方式2: 手动加载
window.LTE.Permission.loadPermissions(userPermissions);
```

## 权限数据结构详解

### 权限动作(PermissionAction)

| 动作       | 描述           |
|------------|----------------|
| `view`     | 查看权限       |
| `create`   | 创建权限       |
| `edit`     | 编辑权限       |
| `delete`   | 删除权限       |
| `*`        | 所有权限       |

### UserPermissions

| 字段      | 类型                | 描述                                                                 |
|-----------|---------------------|----------------------------------------------------------------------|
| `user`    | `UserInfo`          | 用户基本信息                                                         |
| `roles`   | `Role[]`            | 用户拥有的角色列表，按priority字段降序优先级合并                      |
| `routes`  | `RoutePermission[]` | 路由访问权限配置                                                     |
| `menus`   | `MenuPermission[]`  | 菜单可见性和操作权限                                                 |
| `elements`| `ElementPermission[]` | 页面元素权限控制                                               |

### Role

| 字段          | 类型     | 描述                     |
|---------------|----------|--------------------------|
| `id`          | `string` | 角色唯一标识符           |
| `name`        | `string` | 角色名称                 |
| `description` | `string` | 角色描述（可选）         |
| `priority`    | `number` | 角色优先级，值越高权限越高 |

### RoutePermission

| 字段      | 类型                  | 描述                                                                 |
|-----------|-----------------------|----------------------------------------------------------------------|
| `path`    | `string`              | 路由路径，支持通配符`*`，如`/api/*`匹配所有子路径                    |
| `name`    | `string`              | 路由名称                                                             |
| `actions` | `PermissionAction[]`  | 允许的操作动作列表                                                   |

### MenuPermission

| 字段      | 类型                  | 描述                                                                 |
|-----------|-----------------------|----------------------------------------------------------------------|
| `key`     | `string`              | 菜单唯一标识，需与HTML中的`data-permission-key`属性对应              |
| `text`    | `string`              | 菜单显示文本                                                         |
| `visible` | `boolean`             | 是否可见                                                             |
| `actions` | `PermissionAction[]`  | 允许的操作动作列表                                                   |
| `children`| `MenuPermission[]`    | 子菜单列表（可选）                                                   |

### ElementPermission

| 字段      | 类型      | 描述                                                                 |
|-----------|-----------|----------------------------------------------------------------------|
| `key`     | `string`  | 元素唯一标识，需与HTML中的`data-permission-key`属性对应              |
| `visible` | `boolean` | 是否可见                                                             |
| `enabled` | `boolean` | 是否可用（用于按钮等交互元素）                                       |

## HTML集成

### 菜单权限控制

只需在菜单项上添加`data-permission-key`属性：

```html
<li class="nav-item" data-permission-key="dashboard">
  <a href="./index.html" class="nav-link">
    <i class="nav-icon fas fa-tachometer-alt"></i>
    <p>Dashboard</p>
  </a>
</li>

<li class="nav-item" data-permission-key="dashboard_v1">
  <a href="./index.html" class="nav-link">
    <i class="far fa-circle nav-icon"></i>
    <p>Dashboard v1</p>
  </a>
</li>
```

### 页面元素权限控制

```html
<!-- 控制可见性 -->
<button data-permission-key="btn_create_user" class="btn btn-success">
  Create User
</button>

<!-- 控制可用性 -->
<button data-permission-key="btn_edit_user" data-permission-action="edit" class="btn btn-primary">
  Edit User
</button>

<!-- 控制区域可见性 -->
<div data-permission-key="section_settings" class="card">
  <div class="card-header">
    <h3 class="card-title">Settings</h3>
  </div>
  <div class="card-body">
    <!-- Settings form -->
  </div>
</div>
```

## API 使用

### 检查权限

```javascript
// 查看权限
const canViewUsers = window.LTE.Permission.hasPermission('user_management', 'view');

// 编辑权限
const canEditUsers = window.LTE.Permission.hasPermission('user_management', 'edit');

// 所有权限
const hasFullAccess = window.LTE.Permission.hasPermission('user_management', '*');
```

### 动态更新权限

```javascript
const newPermissions = {
  // 新的权限配置
};

window.LTE.Permission.loadPermissions(newPermissions);
```

### 合并多角色权限

```javascript
const adminPerms = {...};
const userPerms = {...};

const mergedPerms = window.LTE.Permission.mergeRolePermissions([adminPerms, userPerms]);
window.LTE.Permission.loadPermissions(mergedPerms);
```

### 启用/禁用路由守卫

```javascript
// 禁用路由守卫
window.LTE.Permission.setRouteGuardEnabled(false);

// 启用路由守卫
window.LTE.Permission.setRouteGuardEnabled(true);
```

## 事件监听

```javascript
document.addEventListener('lte.permission.permissionUpdated', function() {
  console.log('Permissions updated successfully!');
});
```

## 最佳实践

### 1. 权限Key命名规范

使用统一的命名规范，建议采用`模块_功能`的格式：

```
dashboard
user_management
post_view
post_create
post_edit
post_delete
```

### 2. 角色优先级设计

- 超级管理员: 100
- 管理员: 80
- 编辑: 60
- 普通用户: 40
- 访客: 20

### 3. 路由权限设计

- 使用通配符简化配置：`/api/*`
- 公共路由使用`*`权限
- 敏感路由明确指定权限动作

### 4. 安全性注意事项

1.  **客户端权限仅作为辅助控制**: 永远不要依赖客户端权限作为唯一的安全机制，必须在服务端实现完整的权限验证
2.  **权限数据传输**: 生产环境下请使用HTTPS传输权限数据
3.  **敏感信息保护**: 避免在权限数据中传输敏感信息
4.  **定期刷新权限**: 实现定期权限刷新机制，确保权限变更及时生效

## 示例

查看 `src/ts/examples/permission-example.ts` 获取完整的权限配置示例。

## 常见问题

### Q: 权限更新后UI没有变化？

A: 确保调用了`loadPermissions()`方法，该方法会自动触发UI更新。如果问题仍然存在，可以尝试手动触发事件：

```javascript
document.dispatchEvent(new Event('lte.permission.permissionUpdated'));
```

### Q: 路由守卫没有拦截未授权访问？

A: 检查路由守卫是否被禁用，可以通过`setRouteGuardEnabled(true)`重新启用。

### Q: 多角色合并时权限没有按预期合并？

A: 检查角色的`priority`配置，高优先级角色权限会优先保留。权限合并时，动作会自动合并去重。

## 许可证

MIT License