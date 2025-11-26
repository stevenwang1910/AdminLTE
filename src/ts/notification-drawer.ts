import { onDOMContentLoaded } from './util/index.js'

// 通知数据类型定义
export interface Notification {
  id: string;
  title: string;
  content: string;
  timestamp: number;
  isRead: boolean;
  category: string;
  link?: string;
}

// 通知分类类型
export type NotificationCategory = 'system' | 'business' | 'task' | 'other';

// 通知设置类型
export interface NotificationSettings {
  maxDisplayCount: number;
  autoCleanExpiredDays: number;
}

// 通知抽屉组件类
export class NotificationDrawer {
  private container: HTMLElement;
  private toggleButton: HTMLElement;
  private dropdownMenu: HTMLElement;
  private notifications: Notification[] = [];
  private settings: NotificationSettings = {
    maxDisplayCount: 20,
    autoCleanExpiredDays: 30
  };
  private currentCategory: NotificationCategory | 'all' = 'all';
  private isInitialized = false;

  // 本地存储键名
  private static readonly STORAGE_KEY = 'adminlte_notifications';
  private static readonly SETTINGS_KEY = 'adminlte_notification_settings';

  constructor(containerSelector: string) {
    const container = document.querySelector(containerSelector);
    if (!container) {
      throw new Error(`Notification drawer container not found: ${containerSelector}`);
    }
    this.container = container as HTMLElement;
    this.toggleButton = this.container.querySelector('[data-bs-toggle="dropdown"]') as HTMLElement;
    this.dropdownMenu = this.container.querySelector('.dropdown-menu') as HTMLElement;

    this.init();
  }

  // 初始化组件
  private init(): void {
    if (this.isInitialized) return;

    // 加载本地存储的数据
    this.loadFromStorage();

    // 初始化事件监听
    this.initEventListeners();

    // 渲染通知列表
    this.renderNotifications();

    // 更新未读通知计数
    this.updateUnreadCount();

    // 自动清理过期通知
    this.autoCleanExpired();

    this.isInitialized = true;
  }

  // 从本地存储加载数据
  private loadFromStorage(): void {
    try {
      const storedNotifications = localStorage.getItem(NotificationDrawer.STORAGE_KEY);
      if (storedNotifications) {
        this.notifications = JSON.parse(storedNotifications);
      }

      const storedSettings = localStorage.getItem(NotificationDrawer.SETTINGS_KEY);
      if (storedSettings) {
        this.settings = { ...this.settings, ...JSON.parse(storedSettings) };
      }
    } catch (error) {
      console.error('Failed to load notifications from storage:', error);
      this.notifications = [];
    }
  }

  // 保存数据到本地存储
  private saveToStorage(): void {
    try {
      localStorage.setItem(NotificationDrawer.STORAGE_KEY, JSON.stringify(this.notifications));
      localStorage.setItem(NotificationDrawer.SETTINGS_KEY, JSON.stringify(this.settings));
    } catch (error) {
      console.error('Failed to save notifications to storage:', error);
    }
  }

  // 初始化事件监听
  private initEventListeners(): void {
    // 点击标记已读按钮
    this.dropdownMenu.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      
      // 单个通知标记已读
      if (target.closest('.mark-as-read')) {
        e.preventDefault();
        const notificationItem = target.closest('.notification-item') as HTMLElement;
        const notificationId = notificationItem?.dataset.id;
        if (notificationId) {
          this.markAsRead(notificationId);
        }
      }
      
      // 全部标记已读
      if (target.closest('.mark-all-as-read')) {
        e.preventDefault();
        this.markAllAsRead();
      }
      
      // 删除单个通知
      if (target.closest('.delete-notification')) {
        e.preventDefault();
        const notificationItem = target.closest('.notification-item') as HTMLElement;
        const notificationId = notificationItem?.dataset.id;
        if (notificationId) {
          this.deleteNotification(notificationId);
        }
      }
      
      // 批量删除已读通知
      if (target.closest('.delete-read-notifications')) {
        e.preventDefault();
        this.deleteReadNotifications();
      }
      
      // 分类筛选
      if (target.closest('.notification-category-filter')) {
        e.preventDefault();
        const filterElement = target.closest('.notification-category-filter') as HTMLElement;
        const category = filterElement?.dataset.category as NotificationCategory | 'all';
        this.filterByCategory(category);
      }
    });

    // 点击通知项
    this.dropdownMenu.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      const notificationItem = target.closest('.notification-item') as HTMLElement;
      if (notificationItem && !target.closest('.dropdown-item-actions')) {
        const notificationId = notificationItem.dataset.id;
        if (notificationId) {
          const notification = this.notifications.find(n => n.id === notificationId);
          if (notification && !notification.isRead) {
            this.markAsRead(notificationId);
          }
          
          // 如果有链接，跳转
          if (notification?.link) {
            window.location.href = notification.link;
          }
        }
      }
    });

    // 滚动加载更多
    this.dropdownMenu.addEventListener('scroll', (e) => {
      const menu = e.target as HTMLElement;
      if (menu.scrollTop + menu.clientHeight >= menu.scrollHeight - 20) {
        this.loadMoreNotifications();
      }
    });
  }

  // 渲染通知列表
  private renderNotifications(): void {
    // 清空现有内容
    const notificationsContainer = this.dropdownMenu.querySelector('.notifications-container');
    if (!notificationsContainer) return;

    // 筛选通知
    let filteredNotifications = this.notifications;
    if (this.currentCategory !== 'all') {
      filteredNotifications = this.notifications.filter(n => n.category === this.currentCategory);
    }

    // 按时间倒序排列
    filteredNotifications.sort((a, b) => b.timestamp - a.timestamp);

    // 渲染通知项
    const notificationItems = filteredNotifications.slice(0, this.settings.maxDisplayCount).map(notification => this.renderNotificationItem(notification));
    notificationsContainer.innerHTML = notificationItems.join('');

    // 显示/隐藏"加载更多"按钮
    const loadMoreBtn = this.dropdownMenu.querySelector('.load-more-notifications') as HTMLElement;
    if (loadMoreBtn) {
      loadMoreBtn.style.display = filteredNotifications.length > this.settings.maxDisplayCount ? 'block' : 'none';
    }

    // 显示/隐藏空状态
    const emptyState = this.dropdownMenu.querySelector('#emptyNotifications') as HTMLElement;
    if (emptyState) {
      emptyState.style.display = filteredNotifications.length === 0 ? 'block' : 'none';
    }
  }

  // 渲染单个通知项
  private renderNotificationItem(notification: Notification): string {
    const isReadClass = notification.isRead ? 'notification-read' : '';
    const timeAgo = this.formatTimeAgo(notification.timestamp);
    const categoryIcon = this.getCategoryIcon(notification.category);
    const categoryLabel = this.getCategoryLabel(notification.category);

    return `
      <a href="#" class="dropdown-item notification-item ${isReadClass}" data-id="${notification.id}">
        <div class="d-flex">
          <div class="me-3">
            <i class="bi ${categoryIcon} text-${this.getCategoryColor(notification.category)}"></i>
          </div>
          <div class="flex-grow-1">
            <h6 class="dropdown-item-title">${notification.title}</h6>
            <p class="text-sm">${notification.content}</p>
            <p class="text-xs text-secondary">${timeAgo}</p>
            <span class="badge bg-${this.getCategoryColor(notification.category)} text-xs">${categoryLabel}</span>
          </div>
          <div class="dropdown-item-actions">
            ${!notification.isRead ? `<button class="btn btn-xs btn-outline-secondary mark-as-read">Mark as read</button>` : ''}
            <button class="btn btn-xs btn-outline-danger delete-notification">Delete</button>
          </div>
        </div>
      </a>
      <div class="dropdown-divider"></div>
    `;
  }

  // 获取分类图标
  private getCategoryIcon(category: string): string {
    const icons: Record<string, string> = {
      'system': 'bi-gear-fill',
      'business': 'bi-briefcase-fill',
      'task': 'bi-check-circle-fill',
      'other': 'bi-info-circle-fill'
    };
    return icons[category] || icons['other'];
  }

  // 获取分类标签
  private getCategoryLabel(category: string): string {
    const labels: Record<string, string> = {
      'system': 'System',
      'business': 'Business',
      'task': 'Task',
      'other': 'Other'
    };
    return labels[category] || labels['other'];
  }

  // 获取分类颜色
  private getCategoryColor(category: string): string {
    const colors: Record<string, string> = {
      'system': 'primary',
      'business': 'success',
      'task': 'warning',
      'other': 'info'
    };
    return colors[category] || colors['other'];
  }

  // 格式化时间戳为相对时间
  private formatTimeAgo(timestamp: number): string {
    const now = Date.now();
    const diff = now - timestamp;
    const minute = 60 * 1000;
    const hour = 60 * minute;
    const day = 24 * hour;
    const week = 7 * day;
    const month = 30 * day;

    if (diff < minute) return 'Just now';
    if (diff < hour) return `${Math.floor(diff / minute)} mins ago`;
    if (diff < day) return `${Math.floor(diff / hour)} hours ago`;
    if (diff < week) return `${Math.floor(diff / day)} days ago`;
    if (diff < month) return `${Math.floor(diff / week)} weeks ago`;
    return `${Math.floor(diff / month)} months ago`;
  }

  // 更新未读通知计数
  private updateUnreadCount(): void {
    const unreadCount = this.notifications.filter(n => !n.isRead).length;
    const badge = this.toggleButton.querySelector('.navbar-badge') as HTMLElement;
    if (badge) {
      badge.textContent = unreadCount.toString();
      badge.style.display = unreadCount > 0 ? 'inline-block' : 'none';
    }
  }

  // 标记单个通知为已读
  public markAsRead(notificationId: string): void {
    const notification = this.notifications.find(n => n.id === notificationId);
    if (notification && !notification.isRead) {
      notification.isRead = true;
      this.saveToStorage();
      this.renderNotifications();
      this.updateUnreadCount();
    }
  }

  // 标记所有通知为已读
  public markAllAsRead(): void {
    this.notifications.forEach(n => n.isRead = true);
    this.saveToStorage();
    this.renderNotifications();
    this.updateUnreadCount();
  }

  // 删除单个通知
  public deleteNotification(notificationId: string): void {
    this.notifications = this.notifications.filter(n => n.id !== notificationId);
    this.saveToStorage();
    this.renderNotifications();
    this.updateUnreadCount();
  }

  // 删除所有已读通知
  public deleteReadNotifications(): void {
    this.notifications = this.notifications.filter(n => !n.isRead);
    this.saveToStorage();
    this.renderNotifications();
    this.updateUnreadCount();
  }

  // 按分类筛选通知
  public filterByCategory(category: NotificationCategory | 'all'): void {
    this.currentCategory = category;
    this.renderNotifications();
  }

  // 添加新通知
  public addNotification(notification: Omit<Notification, 'id' | 'timestamp' | 'isRead'>): void {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      isRead: false
    };

    this.notifications.unshift(newNotification);
    this.saveToStorage();
    this.renderNotifications();
    this.updateUnreadCount();
  }

  // 加载更多通知
  private loadMoreNotifications(): void {
    const currentCount = this.dropdownMenu.querySelectorAll('.notification-item').length;
    const filteredNotifications = this.currentCategory === 'all' 
      ? this.notifications 
      : this.notifications.filter(n => n.category === this.currentCategory);

    if (currentCount < filteredNotifications.length) {
      const moreNotifications = filteredNotifications.slice(currentCount, currentCount + 10);
      const notificationsContainer = this.dropdownMenu.querySelector('.notifications-container');
      if (notificationsContainer) {
        moreNotifications.forEach(notification => {
          const notificationItem = this.renderNotificationItem(notification);
          notificationsContainer.innerHTML += notificationItem;
        });
      }
    }
  }

  // 自动清理过期通知
  private autoCleanExpired(): void {
    const expiredTime = Date.now() - (this.settings.autoCleanExpiredDays * 24 * 60 * 60 * 1000);
    const beforeCount = this.notifications.length;
    this.notifications = this.notifications.filter(n => n.timestamp > expiredTime);
    
    if (this.notifications.length !== beforeCount) {
      this.saveToStorage();
      this.renderNotifications();
      this.updateUnreadCount();
    }
  }

  // 获取所有通知
  public getAllNotifications(): Notification[] {
    return [...this.notifications];
  }

  // 获取未读通知计数
  public getUnreadCount(): number {
    return this.notifications.filter(n => !n.isRead).length;
  }

  // 更新设置
  public updateSettings(newSettings: Partial<NotificationSettings>): void {
    this.settings = { ...this.settings, ...newSettings };
    this.saveToStorage();
    this.autoCleanExpired();
    this.renderNotifications();
  }
}

// 自动初始化通知抽屉组件
onDOMContentLoaded(() => {
  const notificationDrawers = document.querySelectorAll('.notification-drawer');
  notificationDrawers.forEach(drawer => {
    new NotificationDrawer(`#${drawer.id}`);
  });
});

export default NotificationDrawer;