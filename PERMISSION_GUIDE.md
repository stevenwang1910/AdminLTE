# AdminLTE 权限管理系统指南

## 概述

AdminLTE权限管理系统是一个基于用户角色的客户端路由与菜单可见性权限管理系统。它允许您根据用户的角色和权限动态控制菜单的可见性和页面的访问权限。

## 权限JSON结构规范

### 完整的权限JSON结构

```json
{
  "userId": "user-123456",
  "username": "admin",
  "roles": [
    {
      "roleId": "role-admin",
      "roleName": "Administrator",
      "priority": 100
    }
  ],
  "routes": [
    {
      "path": "/index.html",
      "allowed": true
    }
  ],
  "menuItems": [
    {
      "id": "menu-dashboard",
      "label": "Dashboard",
      "allowed": true,
      "children": [
        {
          "id": "menu-dashboard-v1",
          "label": "Dashboard v1",
          "path": "/index.html",
          "allowed": true
        }
      ]
    }
  ]
}
```

### 字段说明

#### 顶层字段

| 字段名 | 类型 | 描述 |
|-------|------|------|
| userId | string | 用户唯一标识符 |
| username | string | 用户名 |
| roles | array | 用户角色列表 |
| routes | array | 路由权限配置列表 |
| menuItems | array | 菜单权限配置列表 |

#### 角色字段 (Role)

| 字段名 | 类型 | 描述 |
|-------|------|------|
| roleId | string | 角色唯一标识符 |
| roleName | string | 角色名称 |
| priority | number | 角色优先级，数值越高优先级越高 |

#### 路由权限字段 (RoutePermission)

| 字段名 | 类型 | 描述 |
|-------|------|------|
| path | string | 路由路径 |
| allowed | boolean | 是否允许访问该路由 |
| roles | array (可选) | 允许访问该路由的角色列表，用于更细粒度的控制 |

#### 菜单权限字段 (MenuPermission)

| 字段名 | 类型 | 描述 |
|-------|------|------|
| id | string | 菜单项唯一标识符 |
| label | string | 菜单项显示名称 |
| path | string (可选) | 菜单项对应的路由路径 |
| allowed | boolean | 是否允许显示该菜单项 |
| children | array (可选) | 子菜单项列表 |
| roles | array (可选) | 允许访问该菜单项的角色列表，用于更细粒度的控制 |

## 权限管理系统使用方法

### 1. 初始化权限管理系统

```javascript
// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', async () => {
  try {
    // 从服务器加载用户权限数据
    const response = await fetch('./js/permission-example.json');
    const permissionData = await response.json();

    // 初始化权限管理器
    const { permissionManager } = AdminLTE;

    // 设置用户权限
    permissionManager.setUserPermission(permissionData);

    console.log('权限管理系统初始化完成');
  } catch (error) {
    console.error('权限管理系统初始化失败:', error);
  }
});
```

### 2. 监听权限更新事件

```javascript
const { permissionManager } = AdminLTE;

permissionManager.on('permissionUpdated', (permission) => {
  console.log('权限已更新:', permission);
  // 这里可以添加权限更新后的额外处理逻辑
});
```

### 3. 监听路由变化事件

```javascript
const { permissionManager } = AdminLTE;

permissionManager.on('routeChange', (path) => {
  console.log('路由已变化:', path);
  // 这里可以添加路由变化后的额外处理逻辑
});
```

### 4. 动态控制页面元素可见性

```javascript
const { permissionManager } = AdminLTE;

// 控制具有特定选择器的元素的可见性
permissionManager.updateElementVisibility('#admin-only-button', 'admin-access');
```

### 5. 检查特定路由权限

```javascript
const { permissionManager } = AdminLTE;

// 检查是否允许访问特定路由
const isAllowed = permissionManager._checkRoutePermission('/generate/theme.html');
console.log('是否允许访问主题生成页面:', isAllowed);
```

### 6. 检查特定页面元素权限

```javascript
const { permissionManager } = AdminLTE;

// 检查是否允许显示特定页面元素
const isAllowed = permissionManager.checkElementPermission('admin-access');
console.log('是否允许显示管理员按钮:', isAllowed);
```

## 权限管理系统特性

### 1. 动态UI更新

权限变更时无需刷新页面即可动态更新菜单和页面元素的可见性。

### 2. 路由访问控制

对未授权的路由访问提供明确的提示或重定向到403禁止访问页面。

### 3. 多角色支持

支持多角色权限的合并与优先级处理。

### 4. 细粒度控制

实现细粒度的页面元素权限控制，可以控制单个按钮、表单字段等的可见性。

## 示例

### 管理员权限示例

```json
{
  "userId": "user-123456",
  "username": "admin",
  "roles": [
    {
      "roleId": "role-admin",
      "roleName": "Administrator",
      "priority": 100
    }
  ],
  "routes": [
    {
      "path": "/index.html",
      "allowed": true
    },
    {
      "path": "/generate/theme.html",
      "allowed": true,
      "roles": ["role-admin"]
    }
  ],
  "menuItems": [
    {
      "id": "menu-dashboard",
      "label": "Dashboard",
      "allowed": true,
      "children": [
        {
          "id": "menu-dashboard-v1",
          "label": "Dashboard v1",
          "path": "/index.html",
          "allowed": true
        }
      ]
    },
    {
      "id": "menu-theme-generate",
      "label": "Theme Generate",
      "path": "/generate/theme.html",
      "allowed": true,
      "roles": ["role-admin"]
    }
  ]
}
```

### 普通用户权限示例

```json
{
  "userId": "user-654321",
  "username": "user",
  "roles": [
    {
      "roleId": "role-user",
      "roleName": "User",
      "priority": 10
    }
  ],
  "routes": [
    {
      "path": "/index.html",
      "allowed": true
    },
    {
      "path": "/generate/theme.html",
      "allowed": false
    }
  ],
  "menuItems": [
    {
      "id": "menu-dashboard",
      "label": "Dashboard",
      "allowed": true,
      "children": [
        {
          "id": "menu-dashboard-v1",
          "label": "Dashboard v1",
          "path": "/index.html",
          "allowed": true
        }
      ]
    },
    {
      "id": "menu-theme-generate",
      "label": "Theme Generate",
      "path": "/generate/theme.html",
      "allowed": false
    }
  ]
}
```

## 注意事项

1. 权限JSON数据应该从服务器端获取，而不是在客户端硬编码。
2. 路由路径应该与实际的页面路径一致。
3. 菜单项的ID应该与HTML中的菜单项ID一致。
4. 角色优先级用于解决角色之间的权限冲突，数值越高优先级越高。
5. 未配置的路由默认不允许访问。
6. 未配置的菜单项默认隐藏。

## 扩展功能

您可以根据需要扩展权限管理系统的功能，例如：

1. 添加权限缓存功能，减少服务器请求。
2. 添加权限变更通知功能。
3. 添加更细粒度的页面元素权限控制。
4. 添加权限日志记录功能。

## 技术支持

如果您在使用权限管理系统时遇到问题，请参考AdminLTE的官方文档或提交问题到GitHub仓库。