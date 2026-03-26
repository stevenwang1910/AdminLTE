/**
 * --------------------------------------------
 * @file AdminLTE notification-drawer.ts
 * @description Notification drawer component for AdminLTE with persistence.
 * @license MIT
 * --------------------------------------------
 */

import { onDOMContentLoaded } from './util/index'

/**
 * Constants
 * ====================================================
 */

const DATA_KEY = 'lte.notificationDrawer'
const EVENT_KEY = `.${DATA_KEY}`
const EVENT_LOAD = `load${EVENT_KEY}`
const EVENT_UPDATE = `update${EVENT_KEY}`
const EVENT_MARK_ALL_READ = `markAllRead${EVENT_KEY}`
const EVENT_CLEAR_ALL = `clearAll${EVENT_KEY}`

const SELECTOR_DATA_TOGGLE = '[data-lte-toggle="notification-drawer"]'
const SELECTOR_NOTIFICATION_DRAWER = '.notification-drawer'
const SELECTOR_NOTIFICATION_LIST = '.notification-list'
const SELECTOR_NOTIFICATION_ITEM = '.notification-item'
const SELECTOR_NOTIFICATION_UNREAD = '.notification-unread'
const SELECTOR_MARK_ALL_READ = '[data-lte-action="mark-all-read"]'
const SELECTOR_CLEAR_ALL = '[data-lte-action="clear-all"]'
const SELECTOR_FILTER = '[data-lte-filter]'
const SELECTOR_NOTIFICATION_BADGE = '.notification-badge'

const CLASS_NAME_NOTIFICATION_UNREAD = 'notification-unread'
const CLASS_NAME_NOTIFICATION_READ = 'notification-read'
const CLASS_NAME_NOTIFICATION_FILTERED = 'notification-filtered'

/**
 * Types
 * ====================================================
 */

export interface Notification {
  id: string
  title: string
  content: string
  timestamp: number
  isRead: boolean
  category: string
  url?: string
}

export interface NotificationFilter {
  category: string
  isRead?: boolean
}

export interface NotificationSettings {
  maxNotifications: number
  autoCleanDays: number
  showUnreadOnly: boolean
}

/**
 * Class Definition
 * ====================================================
 */

class NotificationDrawer {
  private _element: HTMLElement
  private _notifications: Notification[] = []
  private _settings: NotificationSettings = {
    maxNotifications: 100,
    autoCleanDays: 30,
    showUnreadOnly: false
  }
  private _currentFilter: NotificationFilter = { category: 'all' }

  constructor(element: HTMLElement, settings?: Partial<NotificationSettings>) {
    this._element = element
    this._settings = { ...this._settings, ...settings }
    this._loadNotifications()
    this._initEventListeners()
    this._render()
  }

  /**
   * Load notifications from localStorage
   */
  private _loadNotifications(): void {
    try {
      const stored = localStorage.getItem('adminlte.notifications')
      if (stored) {
        this._notifications = JSON.parse(stored)
        // Auto clean old notifications
        this._cleanOldNotifications()
        // Sort by timestamp (newest first)
        this._notifications.sort((a, b) => b.timestamp - a.timestamp)
      } else {
        // Add default test notifications if none exist
        this._notifications = [
          { id: '1', title: 'System Update Available', content: 'A new version of AdminLTE is available for download.', timestamp: Date.now() - 3600000, isRead: false, category: 'system' },
          { id: '2', title: 'New Business Lead', content: 'You have a new business lead from John Doe.', timestamp: Date.now() - 7200000, isRead: false, category: 'business' },
          { id: '3', title: 'Task Completed', content: 'Your task "Design new dashboard" has been completed.', timestamp: Date.now() - 10800000, isRead: true, category: 'task' },
          { id: '4', title: 'Security Alert', content: 'Multiple failed login attempts detected from IP 192.168.1.100.', timestamp: Date.now() - 14400000, isRead: false, category: 'alert' },
          { id: '5', title: 'New Message', content: 'You have a new message from Sarah Johnson.', timestamp: Date.now() - 18000000, isRead: true, category: 'info' }
        ]
        this._saveNotifications()
      }
    } catch (error) {
      console.error('Failed to load notifications:', error)
      this._notifications = []
    }
  }

  /**
   * Save notifications to localStorage
   */
  private _saveNotifications(): void {
    try {
      localStorage.setItem('adminlte.notifications', JSON.stringify(this._notifications))
      this._dispatchEvent(EVENT_UPDATE)
    } catch (error) {
      console.error('Failed to save notifications:', error)
    }
  }

  /**
   * Clean old notifications based on autoCleanDays setting
   */
  private _cleanOldNotifications(): void {
    const now = Date.now()
    const maxAge = this._settings.autoCleanDays * 24 * 60 * 60 * 1000
    this._notifications = this._notifications.filter(
      notification => now - notification.timestamp < maxAge
    )
  }

  /**
   * Add a new notification
   */
  public addNotification(notification: Omit<Notification, 'id' | 'timestamp' | 'isRead'>): Notification {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      isRead: false
    }

    this._notifications.unshift(newNotification)

    // Limit number of notifications
    if (this._notifications.length > this._settings.maxNotifications) {
      this._notifications = this._notifications.slice(0, this._settings.maxNotifications)
    }

    this._saveNotifications()
    this._render()
    return newNotification
  }

  /**
   * Mark a notification as read
   */
  public markAsRead(id: string): void {
    const notification = this._notifications.find(n => n.id === id)
    if (notification && !notification.isRead) {
      notification.isRead = true
      this._saveNotifications()
      this._render()
    }
  }

  /**
   * Mark all notifications as read
   */
  public markAllAsRead(): void {
    this._notifications.forEach(notification => {
      notification.isRead = true
    })
    this._saveNotifications()
    this._render()
    this._dispatchEvent(EVENT_MARK_ALL_READ)
  }

  /**
   * Delete a notification
   */
  public deleteNotification(id: string): void {
    this._notifications = this._notifications.filter(n => n.id !== id)
    this._saveNotifications()
    this._render()
  }

  /**
   * Clear all notifications
   */
  public clearAll(): void {
    this._notifications = []
    this._saveNotifications()
    this._render()
    this._dispatchEvent(EVENT_CLEAR_ALL)
  }

  /**
   * Filter notifications
   */
  public filter(filter: NotificationFilter): void {
    this._currentFilter = filter
    this._render()
  }

  /**
   * Get filtered notifications
   */
  private _getFilteredNotifications(): Notification[] {
    let filtered = [...this._notifications]

    // Filter by category
    if (this._currentFilter.category !== 'all') {
      filtered = filtered.filter(n => n.category === this._currentFilter.category)
    }

    // Filter by read status
    if (this._currentFilter.isRead !== undefined) {
      filtered = filtered.filter(n => n.isRead === this._currentFilter.isRead)
    }

    return filtered
  }

  /**
   * Get unread count
   */
  public getUnreadCount(): number {
    return this._notifications.filter(n => !n.isRead).length
  }

  /**
   * Render notifications
   */
  private _render(): void {
    const notificationList = this._element.querySelector(SELECTOR_NOTIFICATION_LIST)
    if (!notificationList) return

    const filteredNotifications = this._getFilteredNotifications()

    // Render notification items
    notificationList.innerHTML = filteredNotifications.map(notification => this._renderNotificationItem(notification)).join('')

    // Update unread badge
    this._updateUnreadBadge()

    // Attach event listeners to new items
    this._attachItemEventListeners()
  }

  /**
   * Render a single notification item
   */
  private _renderNotificationItem(notification: Notification): string {
    const isUnread = !notification.isRead
    const readClass = isUnread ? CLASS_NAME_NOTIFICATION_UNREAD : CLASS_NAME_NOTIFICATION_READ
    const timeAgo = this._formatTimeAgo(notification.timestamp)
    const categoryBadge = this._getCategoryBadge(notification.category)

    return `
      <a href="${notification.url || '#'}" class="dropdown-item notification-item ${readClass}" data-notification-id="${notification.id}">
        <div class="d-flex">
          <div class="flex-shrink-0 me-3">
            <span class="notification-icon ${categoryBadge.class}">${categoryBadge.icon}</span>
          </div>
          <div class="flex-grow-1">
            <h3 class="dropdown-item-title">
              ${notification.title}
              ${isUnread ? '<span class="float-end badge bg-danger">New</span>' : ''}
            </h3>
            <p class="fs-7">${notification.content}</p>
            <p class="fs-7 text-secondary">
              <i class="bi bi-clock-fill me-1"></i> ${timeAgo}
            </p>
          </div>
        </div>
      </a>
    `
  }

  /**
   * Get category badge configuration
   */
  private _getCategoryBadge(category: string): { class: string; icon: string } {
    const badges: Record<string, { class: string; icon: string }> = {
      system: { class: 'bg-primary', icon: '<i class="bi bi-gear-fill"></i>' },
      business: { class: 'bg-success', icon: '<i class="bi bi-briefcase-fill"></i>' },
      task: { class: 'bg-warning', icon: '<i class="bi bi-check-circle-fill"></i>' },
      alert: { class: 'bg-danger', icon: '<i class="bi bi-exclamation-triangle-fill"></i>' },
      info: { class: 'bg-info', icon: '<i class="bi bi-info-circle-fill"></i>' }
    }
    return badges[category] || { class: 'bg-secondary', icon: '<i class="bi bi-bell-fill"></i>' }
  }

  /**
   * Format timestamp to time ago
   */
  private _formatTimeAgo(timestamp: number): string {
    const now = Date.now()
    const diff = now - timestamp
    const minute = 60 * 1000
    const hour = 60 * minute
    const day = 24 * hour
    const week = 7 * day
    const month = 30 * day

    if (diff < minute) return 'Just now'
    if (diff < hour) return `${Math.floor(diff / minute)} min ago`
    if (diff < day) return `${Math.floor(diff / hour)} hours ago`
    if (diff < week) return `${Math.floor(diff / day)} days ago`
    if (diff < month) return `${Math.floor(diff / week)} weeks ago`
    return `${Math.floor(diff / month)} months ago`
  }

  /**
   * Update unread badge
   */
  private _updateUnreadBadge(): void {
    const badge = this._element.querySelector(SELECTOR_NOTIFICATION_BADGE)
    if (badge) {
      const unreadCount = this.getUnreadCount()
      if (unreadCount > 0) {
        badge.textContent = unreadCount.toString()
        badge.style.display = 'inline-block'
      } else {
        badge.style.display = 'none'
      }
    }
  }

  /**
   * Initialize event listeners
   */
  private _initEventListeners(): void {
    // Mark all read button
    const markAllReadBtn = this._element.querySelector(SELECTOR_MARK_ALL_READ)
    if (markAllReadBtn) {
      markAllReadBtn.addEventListener('click', (e) => {
        e.preventDefault()
        e.stopPropagation() // Prevent dropdown from closing
        this.markAllAsRead()
      })
    }

    // Clear all button
    const clearAllBtn = this._element.querySelector(SELECTOR_CLEAR_ALL)
    if (clearAllBtn) {
      clearAllBtn.addEventListener('click', (e) => {
        e.preventDefault()
        e.stopPropagation() // Prevent dropdown from closing
        this.clearAll()
      })
    }

    // Filter buttons
    const filterButtons = this._element.querySelectorAll(SELECTOR_FILTER)
    filterButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        e.preventDefault()
        e.stopPropagation() // Prevent dropdown from closing
        const target = e.target as HTMLElement
        const category = target.getAttribute('data-lte-filter') || 'all'
        this.filter({ category })
        
        // Update active filter button
        filterButtons.forEach(btn => btn.classList.remove('active'))
        target.classList.add('active')
      })
    })
  }

  /**
   * Attach event listeners to notification items
   */
  private _attachItemEventListeners(): void {
    const items = this._element.querySelectorAll(SELECTOR_NOTIFICATION_ITEM)
    items.forEach(item => {
      item.addEventListener('click', (e) => {
        const target = e.target as HTMLElement
        const notificationId = target.closest(SELECTOR_NOTIFICATION_ITEM)?.getAttribute('data-notification-id')
        if (notificationId) {
          this.markAsRead(notificationId)
        }
      })
    })
  }

  /**
   * Dispatch custom event
   */
  private _dispatchEvent(eventName: string, detail?: any): void {
    const event = new CustomEvent(eventName, { detail })
    this._element.dispatchEvent(event)
  }

  /**
   * Get all notifications
   */
  public getAllNotifications(): Notification[] {
    return [...this._notifications]
  }

  /**
   * Get current filter
   */
  public getCurrentFilter(): NotificationFilter {
    return { ...this._currentFilter }
  }

  /**
   * Update settings
   */
  public updateSettings(settings: Partial<NotificationSettings>): void {
    this._settings = { ...this._settings, ...settings }
    this._cleanOldNotifications()
    this._saveNotifications()
    this._render()
  }
}

/**
 * Data Api implementation
 * ====================================================
 */

onDOMContentLoaded(() => {
  const drawers = document.querySelectorAll(SELECTOR_NOTIFICATION_DRAWER)
  drawers.forEach(drawer => {
    new NotificationDrawer(drawer as HTMLElement)
  })
})

/**
 * Plugin definition
 * ====================================================
 */

declare global {
  interface Window {
    NotificationDrawer: typeof NotificationDrawer
  }
}

if (typeof window !== 'undefined') {
  window.NotificationDrawer = NotificationDrawer
}

export default NotificationDrawer
