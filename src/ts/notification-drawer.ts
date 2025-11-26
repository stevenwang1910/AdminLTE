import { onDOMContentLoaded } from './util/index.js';

// 通知数据结构定义
export interface Notification {
  id: string;
  title: string;
  content: string;
  timestamp: number;
  isRead: boolean;
  category: 'system' | 'business' | 'task' | 'other';
  icon?: string;
  url?: string;
  createdAt?: number;
  updatedAt?: number;
}

// 通知设置选项
export interface NotificationSettings {
  maxItems: number;
  autoCleanupDays: number;
  showUnreadOnly: boolean;
  categories: Array<'system' | 'business' | 'task' | 'other'>;
}

// 本地存储键名常量
const STORAGE_KEYS = {
  NOTIFICATIONS: 'adminlte_notifications',
  SETTINGS: 'adminlte_notification_settings',
  LAST_READ: 'adminlte_notification_last_read'
};

// 默认设置
const DEFAULT_SETTINGS: NotificationSettings = {
  maxItems: 100,
  autoCleanupDays: 30,
  showUnreadOnly: false,
  categories: ['system', 'business', 'task', 'other']
};

// 通知分类配置
const CATEGORY_CONFIG = {
  system: {
    label: '系统通知',
    icon: 'bi bi-bell',
    color: 'text-bg-danger'
  },
  business: {
    label: '业务提醒',
    icon: 'bi bi-briefcase',
    color: 'text-bg-warning'
  },
  task: {
    label: '任务更新',
    icon: 'bi bi-check-circle',
    color: 'text-bg-success'
  },
  other: {
    label: '其他通知',
    icon: 'bi bi-info-circle',
    color: 'text-bg-primary'
  }
};

class NotificationDrawer {
  // private element: HTMLElement | null = null;
  private badgeElement: HTMLElement | null = null;
  private listElement: HTMLElement | null = null;
  // private filterElement: HTMLElement | null = null;
  private settings: NotificationSettings = DEFAULT_SETTINGS;
  private notifications: Notification[] = [];
  private currentFilter: 'all' | 'unread' | 'system' | 'business' | 'task' | 'other' = 'all';
  private loadedCount = 0;
  private loadStep = 20;

  constructor() {
    this.init();
  }

  // 初始化组件
  private init(): void {
    onDOMContentLoaded(() => {
      this.loadSettings();
      this.loadNotifications();
      
      // 添加测试数据（如果没有通知）
      if (this.notifications.length === 0) {
        this.addTestNotifications();
      }
      
      this.cleanupExpiredNotifications();
      this.setupElements();
      this.setupEventListeners();
      this.updateBadge();
      this.renderNotifications();
    });
  }

  // 添加测试通知
  private addTestNotifications(): void {
    const testNotifications = [
      // 系统通知（不同优先级和时间）
      {
        title: '系统维护通知',
        content: '系统将于今晚22:00-24:00进行例行维护，期间可能会影响部分功能使用，请提前做好准备。',
        category: 'system',
        icon: 'bi bi-tools',
        url: '#'
      },
      {
        title: '安全警告',
        content: '检测到您的账户在新设备上登录，如非本人操作请及时修改密码。',
        category: 'system',
        icon: 'bi bi-shield-shaded',
        url: '#'
      },
      {
        title: '系统更新通知',
        content: '系统已成功更新到版本 3.2.1，新增了多项功能和性能优化。',
        category: 'system',
        icon: 'bi bi-arrow-clockwise',
        url: '#'
      },
      {
        title: '存储空间警告',
        content: '您的存储空间已使用90%，请及时清理不必要的文件或升级存储空间。',
        category: 'system',
        icon: 'bi bi-hdd-network',
        url: '#'
      },
      {
        title: '登录异常提醒',
        content: '检测到5次失败的登录尝试，您的账户已暂时锁定，请30分钟后重试。',
        category: 'system',
        icon: 'bi bi-exclamation-triangle-fill',
        url: '#'
      },
      // 业务通知（订单、客户、销售）
      {
        title: '新订单提醒',
        content: '您有一个新的订单 #ORD-2024-001 已创建，客户要求尽快处理。订单金额：¥2,500.00',
        category: 'business',
        icon: 'bi bi-cart',
        url: '#'
      },
      {
        title: '订单已发货',
        content: '订单 #ORD-2024-002 已发货，快递公司：顺丰速运，运单号：SF123456789',
        category: 'business',
        icon: 'bi bi-truck',
        url: '#'
      },
      {
        title: '客户咨询',
        content: '客户王五发来新的咨询："关于产品的售后服务政策，我想了解更多详情。"',
        category: 'business',
        icon: 'bi bi-question-circle',
        url: '#'
      },
      {
        title: '销售目标达成',
        content: '恭喜！您的团队已完成本月销售目标的120%，再接再厉！',
        category: 'business',
        icon: 'bi bi-trophy',
        url: '#'
      },
      {
        title: '合同到期提醒',
        content: '客户赵六的合同将于7天后到期，请及时跟进续约事宜。',
        category: 'business',
        icon: 'bi bi-file-earmark-contract',
        url: '#'
      },
      // 任务通知（待办、完成、逾期）
      {
        title: '任务完成提醒',
        content: '您分配的任务 "季度报告编写" 已由张三完成，请及时审核。',
        category: 'task',
        icon: 'bi bi-check-circle',
        url: '#'
      },
      {
        title: '待办事项提醒',
        content: '您有3项待办事项需要在今天完成：1. 项目进度汇报 2. 客户拜访 3. 团队会议准备',
        category: 'task',
        icon: 'bi bi-list-task',
        url: '#'
      },
      {
        title: '任务逾期警告',
        content: '任务 "年度预算规划" 已逾期2天，请尽快完成并提交。',
        category: 'task',
        icon: 'bi bi-clock-history',
        url: '#'
      },
      {
        title: '新任务分配',
        content: '您被分配了新任务 "市场调研分析"，截止日期：2024-01-15',
        category: 'task',
        icon: 'bi bi-plus-circle',
        url: '#'
      },
      {
        title: '任务优先级变更',
        content: '任务 "产品需求评审" 的优先级已从"中"变更为"高"，请优先处理。',
        category: 'task',
        icon: 'bi bi-flag',
        url: '#'
      },
      // 其他通知（消息、评论、邀请）
      {
        title: '会议邀请',
        content: '您被邀请参加明天上午10:00的项目进度会议，请准时参加。会议地点：会议室A',
        category: 'other',
        icon: 'bi bi-calendar-event',
        url: '#'
      },
      {
        title: '消息回复',
        content: '李四回复了您的评论："这个方案非常好，我们可以进一步讨论具体的实施细节。"',
        category: 'other',
        icon: 'bi bi-chat',
        url: '#'
      },
      {
        title: '文件共享',
        content: '王五共享了文件 "产品设计稿_v2.0.pdf" 给您，请查收。',
        category: 'other',
        icon: 'bi bi-file-earmark-pdf',
        url: '#'
      },
      {
        title: '好友申请',
        content: '赵六请求添加您为好友，点击查看详细信息并确认。',
        category: 'other',
        icon: 'bi bi-person-plus',
        url: '#'
      },
      {
        title: '活动邀请',
        content: '您被邀请参加本周五下午的团队建设活动，地点：城市公园，时间：14:00',
        category: 'other',
        icon: 'bi bi-people',
        url: '#'
      }
    ];

    testNotifications.forEach(notification => {
      this.addNotification(notification as Omit<Notification, "id" | "timestamp" | "isRead" | "createdAt" | "updatedAt">);
    });
  }

  // 加载设置
  private loadSettings(): void {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (saved) {
        this.settings = { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
      }
    } catch (error) {
      console.error('Failed to load notification settings:', error);
      this.settings = DEFAULT_SETTINGS;
    }
  }

  // 保存设置
  private saveSettings(): void {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(this.settings));
    } catch (error) {
      console.error('Failed to save notification settings:', error);
    }
  }

  // 加载通知
  private loadNotifications(): void {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
      if (saved) {
        this.notifications = (JSON.parse(saved) as Notification[]).toSorted((a: Notification, b: Notification) => 
          b.timestamp - a.timestamp
        );
      }
    } catch (error) {
      console.error('Failed to load notifications:', error);
      this.notifications = [];
    }
  }

  // 保存通知
  private saveNotifications(): void {
    try {
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(this.notifications));
    } catch (error) {
      console.error('Failed to save notifications:', error);
    }
  }

  // 清理过期通知
  private cleanupExpiredNotifications(): void {
    if (this.settings.autoCleanupDays <= 0) return;

    const cutoffTime = Date.now() - (this.settings.autoCleanupDays * 24 * 60 * 60 * 1000);
    this.notifications = this.notifications.filter(notification => 
      notification.timestamp > cutoffTime
    );

    // 限制最大数量
    if (this.notifications.length > this.settings.maxItems) {
      this.notifications = this.notifications.slice(0, this.settings.maxItems);
    }

    this.saveNotifications();
  }

  // 设置 DOM 元素
  private setupElements(): void {
    // this.element = document.querySelector('.notification-drawer');
    this.badgeElement = document.querySelector('.notification-badge');
    this.listElement = document.querySelector('.notification-list');
    // this.filterElement = document.querySelector('.notification-filters');
  }

  // 设置事件监听器
  private setupEventListeners(): void {
    // 点击标记所有已读
    document.addEventListener('click', (e) => {
      if ((e.target as HTMLElement).closest('.mark-all-read')) {
        e.preventDefault();
        this.markAllAsRead();
      }
    });

    // 点击单个通知标记已读
    document.addEventListener('click', (e) => {
      const markReadBtn = (e.target as HTMLElement).closest('.mark-as-read');
      if (markReadBtn) {
        e.preventDefault();
        const notificationId = markReadBtn.getAttribute('data-id');
        if (notificationId) {
          this.markAsRead(notificationId);
        }
      }
    });

    // 点击删除通知
    document.addEventListener('click', (e) => {
      const deleteBtn = (e.target as HTMLElement).closest('.delete-notification');
      if (deleteBtn) {
        e.preventDefault();
        const notificationId = deleteBtn.getAttribute('data-id');
        if (notificationId) {
          this.deleteNotification(notificationId);
        }
      }
    });

    // 点击筛选器
    document.addEventListener('click', (e) => {
      const filterBtn = (e.target as HTMLElement).closest('.notification-filter');
      if (filterBtn) {
        e.preventDefault();
        const filter = filterBtn.getAttribute('data-filter');
        if (filter) {
          // 确保filter是有效的类型
          const validFilters: Array<'all' | 'unread' | 'system' | 'business' | 'task' | 'other'> = ['all', 'unread', 'system', 'business', 'task', 'other'];
          if (validFilters.includes(filter as 'all' | 'unread' | 'system' | 'business' | 'task' | 'other')) {
            this.setFilter(filter as 'all' | 'unread' | 'system' | 'business' | 'task' | 'other');
          }
        }
      }
    });

    // 点击查看全部通知
    document.addEventListener('click', (e) => {
      const viewAllLink = (e.target as HTMLElement).closest('.notification-footer a');
      if (viewAllLink) {
        e.preventDefault();
        // 阻止下拉菜单关闭
        const dropdownMenu = viewAllLink.closest('.dropdown-menu');
        if (dropdownMenu) {
          dropdownMenu.classList.add('show');
        }
        // 加载所有通知
        this.loadAll();
      }
    });

    // 滚动加载更多
    if (this.listElement) {
      this.listElement.addEventListener('scroll', () => {
        if (this.listElement) {
          const { scrollTop, scrollHeight, clientHeight } = this.listElement;
          if (scrollTop + clientHeight >= scrollHeight - 50) {
            this.loadMore();
          }
        }
      });
    }

    // 点击通知项
    document.addEventListener('click', (e) => {
      const notificationItem = (e.target as HTMLElement).closest('.notification-item');
      if (notificationItem && !notificationItem.querySelector('.notification-actions')) {
        const notificationId = notificationItem.getAttribute('data-id');
        if (notificationId) {
          this.handleNotificationClick(notificationId);
        }
      }
    });
  }

  // 设置筛选器
  private setFilter(filter: 'all' | 'unread' | 'system' | 'business' | 'task' | 'other'): void {
    this.currentFilter = filter;
    this.loadedCount = 0;
    this.renderNotifications();

    // 更新筛选器按钮状态
    document.querySelectorAll('.notification-filter').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-filter') === filter);
    });
  }

  // 获取筛选后的通知
  private getFilteredNotifications(): Notification[] {
    let filtered = [...this.notifications];

    // 应用筛选器
    if (this.currentFilter === 'unread') {
      filtered = filtered.filter(n => !n.isRead);
    } else if (this.currentFilter !== 'all') {
      filtered = filtered.filter(n => n.category === this.currentFilter);
    }

    // 应用设置中的分类筛选
    filtered = filtered.filter(n => this.settings.categories.includes(n.category));

    // 应用未读筛选
    if (this.settings.showUnreadOnly) {
      filtered = filtered.filter(n => !n.isRead);
    }

    return filtered;
  }

  // 渲染通知列表
  private renderNotifications(): void {
    if (!this.listElement) return;

    const filtered = this.getFilteredNotifications();
    const toLoad = filtered.slice(this.loadedCount, this.loadedCount + this.loadStep);

    if (toLoad.length === 0) {
      if (this.loadedCount === 0) {
        this.listElement.innerHTML = `
          <div class="text-center py-4">
            <i class="bi bi-inbox fs-1 text-muted mb-3"></i>
            <p class="text-muted">暂无通知</p>
          </div>
        `;
      }
      return;
    }

    toLoad.forEach(notification => {
      const notificationElement = this.createNotificationElement(notification);
      this.listElement?.append(notificationElement);
    });

    this.loadedCount += toLoad.length;
  }

  // 创建通知元素
  private createNotificationElement(notification: Notification): HTMLElement {
    const categoryConfig = CATEGORY_CONFIG[notification.category];
    const isUnread = !notification.isRead;
    const timeAgo = this.getTimeAgo(notification.timestamp);

    const element = document.createElement('a');
    element.href = notification.url || '#';
    element.className = `dropdown-item notification-item ${isUnread ? 'unread' : ''}`;
    element.setAttribute('data-id', notification.id);

    element.innerHTML = `
      <div class="d-flex align-items-start">
        <div class="flex-shrink-0">
          <span class="badge ${categoryConfig.color} rounded-circle p-2">
            <i class="${notification.icon || categoryConfig.icon}"></i>
          </span>
        </div>
        <div class="flex-grow-1 ms-3">
          <div class="d-flex justify-content-between align-items-center">
            <h6 class="notification-title mb-1">${notification.title}</h6>
            <small class="notification-time text-muted">${timeAgo}</small>
          </div>
          <p class="notification-content text-muted mb-2">${this.truncateText(notification.content, 100)}</p>
          <div class="notification-meta d-flex justify-content-between align-items-center">
            <span class="badge ${categoryConfig.color} badge-sm">${categoryConfig.label}</span>
            <div class="notification-actions">
              ${isUnread ?
    `
                <button class="btn btn-xs btn-outline-secondary mark-as-read" data-id="${notification.id}" title="标记已读">
                  <i class="bi bi-check"></i>
                </button>
              ` :
    ''}
              <button class="btn btn-xs btn-outline-danger delete-notification" data-id="${notification.id}" title="删除">
                <i class="bi bi-trash"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    return element;
  }

  // 加载更多通知
  private loadMore(): void {
    const filtered = this.getFilteredNotifications();
    if (this.loadedCount < filtered.length) {
      this.renderNotifications();
    }
  }

  // 加载所有通知
  private loadAll(): void {
    this.loadedCount = 0;
    if (this.listElement) {
      // 清空列表
      this.listElement.innerHTML = '';
      // 渲染所有通知
      this.renderAllNotifications();
      // 滚动到顶部
      this.listElement.scrollTop = 0;
    }
  }

  // 渲染所有通知
  private renderAllNotifications(): void {
    if (!this.listElement) return;

    const filtered = this.getFilteredNotifications();

    if (filtered.length === 0) {
      this.listElement.innerHTML = `
        <div class="text-center py-4">
          <i class="bi bi-inbox fs-1 text-muted mb-3"></i>
          <p class="text-muted">暂无通知</p>
        </div>
      `;
      return;
    }

    filtered.forEach(notification => {
      const notificationElement = this.createNotificationElement(notification);
      this.listElement?.append(notificationElement);
    });

    this.loadedCount = filtered.length;
  }

  // 标记所有已读
  public markAllAsRead(): void {
    this.notifications = this.notifications.map(notification => ({
      ...notification,
      isRead: true
    }));
    this.saveNotifications();
    this.updateBadge();
    this.renderNotifications();
  }

  // 标记单个通知已读
  public markAsRead(id: string): void {
    const notification = this.notifications.find(n => n.id === id);
    if (notification) {
      notification.isRead = true;
      notification.updatedAt = Date.now();
      this.saveNotifications();
      this.updateBadge();
      this.renderNotifications();
    }
  }

  // 删除通知
  public deleteNotification(id: string): void {
    this.notifications = this.notifications.filter(n => n.id !== id);
    this.saveNotifications();
    this.updateBadge();
    this.renderNotifications();
  }

  // 批量删除通知
  public deleteMultiple(ids: string[]): void {
    this.notifications = this.notifications.filter(n => !ids.includes(n.id));
    this.saveNotifications();
    this.updateBadge();
    this.renderNotifications();
  }

  // 添加新通知
  public addNotification(notification: Omit<Notification, 'id' | 'timestamp' | 'isRead' | 'createdAt' | 'updatedAt'>): Notification {
    const newNotification: Notification = {
      ...notification,
      id: this.generateId(),
      timestamp: Date.now(),
      isRead: false,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };

    this.notifications.unshift(newNotification);
    this.saveNotifications();
    this.updateBadge();
    this.renderNotifications();

    return newNotification;
  }

  // 更新通知
  public updateNotification(id: string, updates: Partial<Notification>): Notification | null {
    const index = this.notifications.findIndex(n => n.id === id);
    if (index !== -1) {
      this.notifications[index] = {
        ...this.notifications[index],
        ...updates,
        updatedAt: Date.now()
      };
      this.saveNotifications();
      this.updateBadge();
      this.renderNotifications();
      return this.notifications[index];
    }
    return null;
  }

  // 获取通知数量
  public getNotificationCount(filter: 'all' | 'unread' = 'all'): number {
    if (filter === 'unread') {
      return this.notifications.filter(n => !n.isRead).length;
    }
    return this.notifications.length;
  }

  // 更新通知徽章
  private updateBadge(): void {
    const unreadCount = this.getNotificationCount('unread');
    if (this.badgeElement) {
      if (unreadCount > 0) {
        this.badgeElement.textContent = unreadCount.toString();
        this.badgeElement.style.display = 'inline-block';
      } else {
        this.badgeElement.style.display = 'none';
      }
    }
  }

  // 处理通知点击
  private handleNotificationClick(id: string): void {
    this.markAsRead(id);
    // 可以在这里添加跳转逻辑
  }

  // 生成唯一 ID
  private generateId(): string {
    return `notification_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
  }

  // 格式化时间为相对时间
  private getTimeAgo(timestamp: number): string {
    const now = Date.now();
    const diff = now - timestamp;
    const minute = 60 * 1000;
    const hour = 60 * minute;
    const day = 24 * hour;
    const week = 7 * day;
    const month = 30 * day;

    if (diff < minute) return '刚刚';
    if (diff < hour) return `${Math.floor(diff / minute)}分钟前`;
    if (diff < day) return `${Math.floor(diff / hour)}小时前`;
    if (diff < week) return `${Math.floor(diff / day)}天前`;
    if (diff < month) return `${Math.floor(diff / week)}周前`;
    return `${Math.floor(diff / month)}个月前`;
  }

  // 截断文本
  private truncateText(text: string, maxLength: number): string {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + '...';
  }

  // 获取所有通知
  public getAllNotifications(): Notification[] {
    return [...this.notifications];
  }

  // 获取设置
  public getSettings(): NotificationSettings {
    return { ...this.settings };
  }

  // 更新设置
  public updateSettings(newSettings: Partial<NotificationSettings>): void {
    this.settings = { ...this.settings, ...newSettings };
    this.saveSettings();
    this.cleanupExpiredNotifications();
    this.renderNotifications();
  }

  // 清空所有通知
  public clearAll(): void {
    this.notifications = [];
    this.saveNotifications();
    this.updateBadge();
    this.renderNotifications();
  }
}

// 导出单例实例
const notificationDrawer = new NotificationDrawer();
export default notificationDrawer;
export { NotificationDrawer };