/**
 * --------------------------------------------
 * @file AdminLTE notification-drawer.ts
 * @description Notification drawer for AdminLTE.
 * @license MIT
 * --------------------------------------------
 */

import { onDOMContentLoaded } from './util/index.js'

/**
 * ------------------------------------------------------------------------
 * Constants
 * ------------------------------------------------------------------------
 */

const DATA_KEY = 'lte.notification-drawer'
const EVENT_KEY = `.${DATA_KEY}`

const EVENT_OPEN = `open${EVENT_KEY}`
const EVENT_CLOSE = `close${EVENT_KEY}`
const EVENT_MARK_READ = `markRead${EVENT_KEY}`
const EVENT_MARK_ALL_READ = `markAllRead${EVENT_KEY}`
const EVENT_DELETE = `delete${EVENT_KEY}`
const EVENT_DELETE_ALL = `deleteAll${EVENT_KEY}`

const CLASS_NAME_NOTIFICATION_READ = 'notification-read'
const CLASS_NAME_NOTIFICATION_UNREAD = 'notification-unread'
const CLASS_NAME_DROPDOWN_MENU = 'dropdown-menu'
const CLASS_NAME_DROPDOWN_ITEM = 'dropdown-item'
const CLASS_NAME_DROPDOWN_HEADER = 'dropdown-header'
const CLASS_NAME_DROPDOWN_DIVIDER = 'dropdown-divider'
const CLASS_NAME_NAVBAR_BADGE = 'navbar-badge'
const CLASS_NAME_BADGE = 'badge'
const CLASS_NAME_TEXT_BG_DANGER = 'text-bg-danger'
const CLASS_NAME_TEXT_BG_WARNING = 'text-bg-warning'
const CLASS_NAME_TEXT_BG_SUCCESS = 'text-bg-success'
const CLASS_NAME_TEXT_BG_INFO = 'text-bg-info'
const CLASS_NAME_TEXT_SECONDARY = 'text-secondary'
const CLASS_NAME_BI = 'bi'
const CLASS_NAME_BI_BELL_FILL = 'bi-bell-fill'
const CLASS_NAME_BI_ENVELOPE = 'bi-envelope'
const CLASS_NAME_BI_PEOPLE_FILL = 'bi-people-fill'
const CLASS_NAME_BI_FILE_EARMARK_FILL = 'bi-file-earmark-fill'
const CLASS_NAME_BI_CLOCK_FILL = 'bi-clock-fill'
const CLASS_NAME_BI_CHECK_CIRCLE = 'bi-check-circle'
const CLASS_NAME_BI_TRASH = 'bi-trash'

const SELECTOR_NOTIFICATION_TOGGLE = '[data-lte-toggle="notification-drawer"]'
const SELECTOR_NOTIFICATION_DRAWER = '.notification-drawer'
const SELECTOR_NOTIFICATION_LIST = '.notification-list'
const SELECTOR_NOTIFICATION_ITEM = '.notification-item'
const SELECTOR_MARK_READ_BTN = '[data-lte-action="mark-read"]'
const SELECTOR_MARK_ALL_READ_BTN = '[data-lte-action="mark-all-read"]'
const SELECTOR_DELETE_BTN = '[data-lte-action="delete"]'
const SELECTOR_DELETE_ALL_BTN = '[data-lte-action="delete-all"]'
const SELECTOR_FILTER_BTN = '[data-lte-filter="notification"]'

/**
 * ------------------------------------------------------------------------
 * Types
 * ------------------------------------------------------------------------
 */

type NotificationCategory = 'system' | 'business' | 'task' | 'message' | 'other'

type Notification = {
  id: string
  title: string
  content: string
  timestamp: number
  isRead: boolean
  category: NotificationCategory
  url?: string
}

type Config = {
  storageKey: string
  maxNotifications: number
  autoCleanExpired: boolean
  expiredDays: number
}

const Defaults: Config = {
  storageKey: 'adminlte_notifications',
  maxNotifications: 100,
  autoCleanExpired: true,
  expiredDays: 30
}

/**
 * ------------------------------------------------------------------------
 * Utility Functions
 * ------------------------------------------------------------------------
 */

const getCategoryIcon = (category: NotificationCategory): string => {
  switch (category) {
    case 'system':
      return CLASS_NAME_BI_BELL_FILL
    case 'business':
      return CLASS_NAME_BI_FILE_EARMARK_FILL
    case 'task':
      return CLASS_NAME_BI_CHECK_CIRCLE
    case 'message':
      return CLASS_NAME_BI_ENVELOPE
    case 'other':
      return CLASS_NAME_BI_PEOPLE_FILL
    default:
      return CLASS_NAME_BI_BELL_FILL
  }
}

const getCategoryColor = (category: NotificationCategory): string => {
  switch (category) {
    case 'system':
      return CLASS_NAME_TEXT_BG_DANGER
    case 'business':
      return CLASS_NAME_TEXT_BG_WARNING
    case 'task':
      return CLASS_NAME_TEXT_BG_SUCCESS
    case 'message':
      return CLASS_NAME_TEXT_BG_INFO
    case 'other':
      return CLASS_NAME_TEXT_BG_WARNING
    default:
      return CLASS_NAME_TEXT_BG_DANGER
  }
}

const formatTime = (timestamp: number): string => {
  const now = Date.now()
  const diff = now - timestamp
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 60) {
    return `${minutes} mins`
  } else if (hours < 24) {
    return `${hours} hours`
  } else if (days < 7) {
    return `${days} days`
  } else {
    const date = new Date(timestamp)
    return date.toLocaleDateString()
  }
}

/**
 * ------------------------------------------------------------------------
 * Class Definition
 * ------------------------------------------------------------------------
 */

class NotificationDrawer {
  _element: HTMLElement
  _config: Config
  _notifications: Notification[] = []
  _filteredNotifications: Notification[] = []
  _currentFilter: NotificationCategory | 'all' = 'all'

  constructor(element: HTMLElement, config: Config) {
    this._element = element
    this._config = { ...Defaults, ...config }
    this._loadNotifications()

    // Add test data if no notifications exist
    if (this._notifications.length === 0) {
      this._addTestNotifications()
    }
  }

  /**
   * Load notifications from localStorage
   */
  _loadNotifications(): void {
    try {
      const stored = localStorage.getItem(this._config.storageKey)
      if (stored) {
        this._notifications = JSON.parse(stored)

        // Auto clean expired notifications
        if (this._config.autoCleanExpired) {
          const now = Date.now()
          const expiredTime = this._config.expiredDays * 24 * 60 * 60 * 1000
          this._notifications = this._notifications.filter(
            (notification) => now - notification.timestamp < expiredTime
          )
        }

        // Limit number of notifications
        if (this._notifications.length > this._config.maxNotifications) {
          this._notifications = this._notifications.slice(
            0, this._config.maxNotifications
          )
        }

        this._filteredNotifications = [...this._notifications]
      }
    } catch (error) {
      console.error('Failed to load notifications:', error)
      this._notifications = []
      this._filteredNotifications = []
    }
  }

  /**
   * Save notifications to localStorage
   */
  _saveNotifications(): void {
    try {
      localStorage.setItem(this._config.storageKey, JSON.stringify(this._notifications))
    } catch (error) {
      console.error('Failed to save notifications:', error)
    }
  }

  /**
   * Render notifications
   */
  _renderNotifications(): void {
    const notificationList = this._element.querySelector(SELECTOR_NOTIFICATION_LIST)
    if (!notificationList) return

    // Clear existing notifications
    notificationList.innerHTML = ''

    // Render filtered notifications
    this._filteredNotifications.forEach((notification) => {
      const notificationItem = document.createElement('a')
      notificationItem.className = `${CLASS_NAME_DROPDOWN_ITEM} notification-item ${notification.isRead ? CLASS_NAME_NOTIFICATION_READ : CLASS_NAME_NOTIFICATION_UNREAD}`
      notificationItem.href = notification.url || '#'
      notificationItem.dataset.notificationId = notification.id

      const categoryIcon = getCategoryIcon(notification.category)
      const categoryColor = getCategoryColor(notification.category)
      const formattedTime = formatTime(notification.timestamp)

      notificationItem.innerHTML = `
        <div class="d-flex align-items-start">
          <div class="flex-shrink-0 me-3">
            <span class="${CLASS_NAME_BADGE} ${categoryColor} p-2">
              <i class="${CLASS_NAME_BI} ${categoryIcon}"></i>
            </span>
          </div>
          <div class="flex-grow-1">
            <h3 class="fs-6 fw-semibold mb-1">${notification.title}</h3>
            <p class="fs-7 mb-1">${notification.content}</p>
            <p class="fs-7 ${CLASS_NAME_TEXT_SECONDARY}">
              <i class="${CLASS_NAME_BI} ${CLASS_NAME_BI_CLOCK_FILL} me-1"></i> ${formattedTime}
            </p>
          </div>
          <div class="flex-shrink-0 ms-2">
            <button class="btn btn-sm btn-link p-0" data-lte-action="mark-read" data-notification-id="${notification.id}">
              <i class="${CLASS_NAME_BI} ${CLASS_NAME_BI_CHECK_CIRCLE}"></i>
            </button>
            <button class="btn btn-sm btn-link p-0 ms-1" data-lte-action="delete" data-notification-id="${notification.id}">
              <i class="${CLASS_NAME_BI} ${CLASS_NAME_BI_TRASH}"></i>
            </button>
          </div>
        </div>
      `

      notificationList.appendChild(notificationItem)
    })

    // Update badge count
    this._updateBadge()
  }

  /**
   * Update badge count with unread notifications
   */
  _updateBadge(): void {
    const toggleBtn = this._element.querySelector(SELECTOR_NOTIFICATION_TOGGLE)
    if (!toggleBtn) return

    let badge = toggleBtn.querySelector(`.${CLASS_NAME_NAVBAR_BADGE}`)
    const unreadCount = this._notifications.filter(n => !n.isRead).length

    if (unreadCount > 0) {
      if (!badge) {
        badge = document.createElement('span')
        badge.className = `${CLASS_NAME_NAVBAR_BADGE} ${CLASS_NAME_BADGE} ${CLASS_NAME_TEXT_BG_WARNING}`
        toggleBtn.appendChild(badge)
      }
      badge.textContent = unreadCount.toString()
    } else if (badge) {
      badge.remove()
    }
  }

  /**
   * Add test notifications
   */
  _addTestNotifications(): void {
    const testNotifications: Notification[] = [
      {
        id: '1',
        title: 'System Update',
        content: 'A new system update is available. Please install it as soon as possible.',
        timestamp: Date.now() - 3600000, // 1 hour ago
        isRead: false,
        category: 'system',
        url: '/admin/system/update'
      },
      {
        id: '2',
        title: 'New Order',
        content: 'You have received a new order #12345 from John Doe.',
        timestamp: Date.now() - 7200000, // 2 hours ago
        isRead: false,
        category: 'business',
        url: '/admin/orders/12345'
      },
      {
        id: '3',
        title: 'Task Completed',
        content: 'The task "Update website content" has been completed by Jane Smith.',
        timestamp: Date.now() - 10800000, // 3 hours ago
        isRead: true,
        category: 'task',
        url: '/admin/tasks/456'
      },
      {
        id: '4',
        title: 'New Message',
        content: 'You have a new message from Sarah Johnson regarding the upcoming meeting.',
        timestamp: Date.now() - 14400000, // 4 hours ago
        isRead: false,
        category: 'message',
        url: '/admin/messages/789'
      },
      {
        id: '5',
        title: 'Low Stock Alert',
        content: 'The product "Wireless Headphones" is running low on stock. Only 5 items left.',
        timestamp: Date.now() - 18000000, // 5 hours ago
        isRead: true,
        category: 'business',
        url: '/admin/products/101'
      }
    ]

    this._notifications = testNotifications
    this._filteredNotifications = [...this._notifications]
    this._saveNotifications()
    this._renderNotifications()
  }

  /**
   * Filter notifications by category
   */
  filter(category: NotificationCategory | 'all'): void {
    this._currentFilter = category

    if (category === 'all') {
      this._filteredNotifications = [...this._notifications]
    } else {
      this._filteredNotifications = this._notifications.filter(
        (notification) => notification.category === category
      )
    }

    this._renderNotifications()
  }

  /**
   * Add a new notification
   */
  addNotification(notification: Omit<Notification, 'id' | 'timestamp' | 'isRead'>): void {
    const newNotification: Notification = {
      ...notification,
      id: `notification_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: Date.now(),
      isRead: false
    }

    this._notifications.unshift(newNotification)

    // Limit number of notifications
    if (this._notifications.length > this._config.maxNotifications) {
      this._notifications = this._notifications.slice(0, this._config.maxNotifications)
    }

    this.filter(this._currentFilter)
    this._saveNotifications()
  }

  /**
   * Mark a notification as read
   */
  markRead(notificationId: string): void {
    const notification = this._notifications.find(n => n.id === notificationId)
    if (notification && !notification.isRead) {
      notification.isRead = true
      this.filter(this._currentFilter)
      this._saveNotifications()

      const event = new CustomEvent(EVENT_MARK_READ, { detail: { notificationId } })
      this._element.dispatchEvent(event)
    }
  }

  /**
   * Mark all notifications as read
   */
  markAllRead(): void {
    this._notifications.forEach(n => n.isRead = true)
    this.filter(this._currentFilter)
    this._saveNotifications()

    const event = new Event(EVENT_MARK_ALL_READ)
    this._element.dispatchEvent(event)
  }

  /**
   * Delete a notification
   */
  deleteNotification(notificationId: string): void {
    this._notifications = this._notifications.filter(n => n.id !== notificationId)
    this.filter(this._currentFilter)
    this._saveNotifications()

    const event = new CustomEvent(EVENT_DELETE, { detail: { notificationId } })
    this._element.dispatchEvent(event)
  }

  /**
   * Delete all notifications
   */
  deleteAll(): void {
    this._notifications = []
    this.filter(this._currentFilter)
    this._saveNotifications()

    const event = new Event(EVENT_DELETE_ALL)
    this._element.dispatchEvent(event)
  }

  /**
   * Get all notifications
   */
  getNotifications(): Notification[] {
    return [...this._notifications]
  }

  /**
   * Get unread notifications
   */
  getUnreadNotifications(): Notification[] {
    return this._notifications.filter(n => !n.isRead)
  }

  /**
   * Get read notifications
   */
  getReadNotifications(): Notification[] {
    return this._notifications.filter(n => n.isRead)
  }

  /**
   * Initialize the notification drawer
   */
  init(): void {
    this._renderNotifications()
    this._bindEvents()
  }

  /**
   * Bind event listeners
   */
  _bindEvents(): void {
    // Mark as read button
    this._element.addEventListener('click', (event) => {
      const target = event.target as HTMLElement
      const markReadBtn = target.closest(SELECTOR_MARK_READ_BTN)

      if (markReadBtn) {
        event.preventDefault()
        const notificationId = markReadBtn.dataset.notificationId
        if (notificationId) {
          this.markRead(notificationId)
        }
      }
    })

    // Delete button
    this._element.addEventListener('click', (event) => {
      const target = event.target as HTMLElement
      const deleteBtn = target.closest(SELECTOR_DELETE_BTN)

      if (deleteBtn) {
        event.preventDefault()
        const notificationId = deleteBtn.dataset.notificationId
        if (notificationId) {
          this.deleteNotification(notificationId)
        }
      }
    })

    // Mark all as read button
    this._element.addEventListener('click', (event) => {
      const target = event.target as HTMLElement
      const markAllReadBtn = target.closest(SELECTOR_MARK_ALL_READ_BTN)

      if (markAllReadBtn) {
        event.preventDefault()
        this.markAllRead()
      }
    })

    // Delete all button
    this._element.addEventListener('click', (event) => {
      const target = event.target as HTMLElement
      const deleteAllBtn = target.closest(SELECTOR_DELETE_ALL_BTN)

      if (deleteAllBtn) {
        event.preventDefault()
        this.deleteAll()
      }
    })

    // Filter button
    this._element.addEventListener('click', (event) => {
      const target = event.target as HTMLElement
      const filterBtn = target.closest(SELECTOR_FILTER_BTN)

      if (filterBtn) {
        event.preventDefault()
        const category = filterBtn.dataset.lteCategory as NotificationCategory | 'all'
        if (category) {
          this.filter(category)
        }
      }
    })
  }
}

/**
 * ------------------------------------------------------------------------
 * Data Api implementation
 * ------------------------------------------------------------------------
 */

onDOMContentLoaded(() => {
  const notificationDrawers = document.querySelectorAll(SELECTOR_NOTIFICATION_DRAWER)

  notificationDrawers.forEach((drawer) => {
    const data = new NotificationDrawer(drawer as HTMLElement, Defaults)
    data.init()
  })
})

/**
 * ------------------------------------------------------------------------
 * Exports
 * ------------------------------------------------------------------------
 */

export default NotificationDrawer
