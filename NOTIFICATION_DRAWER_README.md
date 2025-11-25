# Notification Drawer Component for AdminLTE

一个功能完善、持久化的通知抽屉组件，无缝集成到AdminLTE导航栏系统中。

## 功能特性

### 核心功能
- ✅ 通知展示：以列表形式清晰展示通知，包含标题、内容摘要、时间戳和分类标签
- ✅ 标记已读：实现单个通知标记已读和全部标记已读功能，已读通知有视觉区分
- ✅ 分类筛选：支持按通知类型（系统通知、业务提醒、任务更新、警报）进行分类筛选
- ✅ 数据持久化：使用localStorage实现客户端通知数据存储，页面刷新或浏览器重启后数据不丢失
- ✅ 响应式设计：确保在不同屏幕尺寸下均能正常显示和操作

### UI/UX 特性
- ✅ 未读通知红点标记和数字计数器
- ✅ 平滑的抽屉展开/收起动画效果
- ✅ 通知项悬停效果和点击交互反馈
- ✅ 自定义滚动条优化显示
- ✅ 空状态提示

### 性能与可扩展性
- ✅ 本地缓存策略，减少不必要的存储操作
- ✅ 代码结构清晰，预留扩展接口
- ✅ 错误处理机制，确保组件稳定性

## 安装与集成

### 1. 依赖项
- AdminLTE 4.x
- Bootstrap 5.x
- Bootstrap Icons

### 2. 文件结构

```
adminlte/
├── src/
│   ├── ts/
│   │   └── notification-drawer.ts    # 通知抽屉核心TypeScript代码
│   ├── scss/
│   │   └── _notification-drawer.scss  # 通知抽屉样式
│   └── html/
│       ├── components/
│       │   └── dashboard/
│       │       └── _topbar.astro      # 导航栏集成
│       └── pages/
│           └── notification-drawer-example.html  # 使用示例
└── dist/
    ├── js/
    │   └── adminlte.min.js            # 编译后的JavaScript
    └── css/
        └── adminlte.min.css           # 编译后的CSS
```

### 3. 集成步骤

#### 3.1 样式集成

在 `src/scss/adminlte.scss` 中导入通知抽屉样式：

```scss
// ... existing imports ...
// AdminLTE Notification Drawer
@import "notification-drawer";
// ... existing imports ...
```

#### 3.2 JavaScript集成

在 `src/ts/adminlte.ts` 中导入并导出通知抽屉组件：

```typescript
// ... existing imports ...
import NotificationDrawer from './notification-drawer';
// ... existing code ...

export {
  // ... existing exports ...
  NotificationDrawer
};
```

#### 3.3 HTML集成

在导航栏中添加通知抽屉HTML结构：

```html
<li class="nav-item dropdown notification-drawer">
  <a class="nav-link" data-bs-toggle="dropdown" href="#" data-lte-toggle="notification-drawer">
    <i class="bi bi-bell-fill"></i>
    <span class="navbar-badge badge text-bg-warning notification-badge">0</span>
  </a>
  <div class="dropdown-menu dropdown-menu-lg dropdown-menu-end">
    <!-- Notification Header -->
    <div class="notification-header">
      <i class="bi bi-bell-fill me-2"></i> Notifications
    </div>
    
    <!-- Notification Filter -->
    <div class="notification-filter">
      <div class="btn-group" role="group">
        <button type="button" class="btn active" data-lte-filter="all">All</button>
        <button type="button" class="btn" data-lte-filter="system">System</button>
        <button type="button" class="btn" data-lte-filter="business">Business</button>
        <button type="button" class="btn" data-lte-filter="task">Tasks</button>
        <button type="button" class="btn" data-lte-filter="alert">Alerts</button>
      </div>
    </div>
    
    <!-- Notification List -->
    <div class="notification-list">
      <!-- Notifications will be dynamically rendered here -->
    </div>
    
    <!-- Notification Actions -->
    <div class="notification-actions">
      <button type="button" class="btn btn-sm btn-outline-primary me-2" data-lte-action="mark-all-read">
        <i class="bi bi-check-all me-1"></i> Mark All Read
      </button>
      <button type="button" class="btn btn-sm btn-outline-danger" data-lte-action="clear-all">
        <i class="bi bi-trash me-1"></i> Clear All
      </button>
    </div>
  </div>
</li>
```

## 使用方法

### 1. 初始化组件

```typescript
// 获取通知抽屉元素
const drawerElement = document.querySelector('.notification-drawer');

// 初始化通知抽屉组件
const notificationDrawer = new NotificationDrawer(drawerElement);
```

### 2. 添加通知

```typescript
notificationDrawer.addNotification({
  title: 'New System Update',
  content: 'A new version of AdminLTE is available for download.',
  category: 'system',
  url: 'https://adminlte.io'
});
```

### 3. 标记通知为已读

```typescript
// 标记单个通知为已读
notificationDrawer.markAsRead(notificationId);

// 标记所有通知为已读
notificationDrawer.markAllAsRead();
```

### 4. 删除通知

```typescript
// 删除单个通知
notificationDrawer.deleteNotification(notificationId);

// 清空所有通知
notificationDrawer.clearAll();
```

### 5. 筛选通知

```typescript
// 按分类筛选
notificationDrawer.filter({ category: 'business' });

// 显示所有通知
notificationDrawer.filter({ category: 'all' });
```

### 6. 获取通知数据

```typescript
// 获取所有通知
const allNotifications = notificationDrawer.getAllNotifications();

// 获取未读通知数量
const unreadCount = notificationDrawer.getUnreadCount();

// 获取已读通知数量
const readCount = notificationDrawer.getReadCount();
```

## API 参考

### NotificationDrawer 类

#### 构造函数

```typescript
new NotificationDrawer(element: HTMLElement, options?: NotificationDrawerOptions)
```

**参数：**
- `element`: 通知抽屉的HTML元素
- `options`: 可选配置对象

#### 方法

| 方法名 | 描述 | 参数 | 返回值 |
|--------|------|------|--------|
| `addNotification(notification: NotificationData)` | 添加新通知 | `notification`: 通知数据对象 | `string`: 通知ID |
| `markAsRead(id: string)` | 标记通知为已读 | `id`: 通知ID | `void` |
| `markAllAsRead()` | 标记所有通知为已读 | - | `void` |
| `deleteNotification(id: string)` | 删除通知 | `id`: 通知ID | `void` |
| `clearAll()` | 清空所有通知 | - | `void` |
| `filter(filterOptions: FilterOptions)` | 筛选通知 | `filterOptions`: 筛选选项对象 | `void` |
| `getAllNotifications()` | 获取所有通知 | - | `NotificationData[]` |
| `getUnreadCount()` | 获取未读通知数量 | - | `number` |
| `getReadCount()` | 获取已读通知数量 | - | `number` |
| `render()` | 渲染通知列表 | - | `void` |
| `updateBadge()` | 更新未读通知徽章 | - | `void` |

### 数据类型

#### NotificationData

```typescript
interface NotificationData {
  id?: string;
  title: string;
  content: string;
  timestamp?: number;
  isRead?: boolean;
  category?: string;
  url?: string;
}
```

**属性：**
- `id`: 通知唯一标识符（自动生成）
- `title`: 通知标题
- `content`: 通知内容
- `timestamp`: 时间戳（自动生成）
- `isRead`: 是否已读（默认：false）
- `category`: 通知分类（system, business, task, alert）
- `url`: 点击通知跳转的URL

#### FilterOptions

```typescript
interface FilterOptions {
  category?: string;
}
```

**属性：**
- `category`: 筛选的分类（all, system, business, task, alert）

#### NotificationDrawerOptions

```typescript
interface NotificationDrawerOptions {
  storageKey?: string;
}
```

**属性：**
- `storageKey`: localStorage存储键（默认：'adminlte_notifications'）

## 事件

组件会触发以下自定义事件：

| 事件名 | 描述 | 事件数据 |
|--------|------|----------|
| `notification:added` | 通知添加成功 | `{ notification: NotificationData }` |
| `notification:read` | 通知标记为已读 | `{ id: string }` |
| `notification:deleted` | 通知删除成功 | `{ id: string }` |
| `notification:all-read` | 所有通知标记为已读 | - |
| `notification:cleared` | 所有通知清空 | - |
| `notification:filtered` | 通知筛选完成 | `{ filter: FilterOptions }` |

**示例：**

```typescript
notificationDrawer.element.addEventListener('notification:added', (event) => {
  console.log('Notification added:', event.detail.notification);
});
```

## 样式自定义

### CSS类

| 类名 | 描述 |
|------|------|
| `.notification-drawer` | 通知抽屉容器 |
| `.notification-header` | 通知抽屉头部 |
| `.notification-filter` | 通知筛选器 |
| `.notification-list` | 通知列表容器 |
| `.notification-item` | 单个通知项 |
| `.notification-item.unread` | 未读通知项 |
| `.notification-item.read` | 已读通知项 |
| `.notification-icon` | 通知图标 |
| `.notification-content` | 通知内容 |
| `.notification-title` | 通知标题 |
| `.notification-text` | 通知文本 |
| `.notification-time` | 通知时间戳 |
| `.notification-actions` | 通知操作区 |
| `.notification-empty` | 空状态提示 |

### 颜色变量

可以通过覆盖以下CSS变量来自定义颜色：

```css
:root {
  --notification-unread-bg: #fff3cd;
  --notification-unread-border: #ffeeba;
  --notification-read-bg: #f8f9fa;
  --notification-read-border: #e9ecef;
  --notification-hover-bg: #e9ecef;
  --notification-icon-system: #007bff;
  --notification-icon-business: #28a745;
  --notification-icon-task: #ffc107;
  --notification-icon-alert: #dc3545;
}
```

## 开发与构建

### 构建命令

```bash
# 编译CSS和JavaScript
npm run build

# 启动开发服务器
npm run dev
```

### 开发流程

1. 修改 `src/ts/notification-drawer.ts` 实现功能
2. 修改 `src/scss/_notification-drawer.scss` 调整样式
3. 运行 `npm run build` 编译代码
4. 在浏览器中测试组件

## 浏览器兼容性

- Chrome (推荐)
- Firefox
- Safari
- Edge

## 许可证

MIT License

## 贡献

欢迎提交Issue和Pull Request来改进这个组件。

## 联系方式

如有问题或建议，请通过以下方式联系：
- 提交Issue到项目仓库
- 发送邮件到 [your-email@example.com]
