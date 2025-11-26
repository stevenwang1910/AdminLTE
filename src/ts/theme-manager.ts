/**
 * --------------------------------------------
 * @file AdminLTE theme-manager.ts
 * @description Theme manager for AdminLTE.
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

const DATA_KEY = 'lte.theme-manager'
const EVENT_KEY = `.${DATA_KEY}`

const EVENT_THEME_CHANGED = `themeChanged${EVENT_KEY}`
const EVENT_LAYOUT_CHANGED = `layoutChanged${EVENT_KEY}`
const EVENT_SIDEBAR_MODE_CHANGED = `sidebarModeChanged${EVENT_KEY}`

const LOCAL_STORAGE_KEY = 'adminlte-theme-settings'

const CLASS_NAME_LAYOUT_FIXED = 'layout-fixed'
const CLASS_NAME_LAYOUT_FLUID = 'layout-fluid'
const CLASS_NAME_SIDEBAR_MINI = 'sidebar-mini'
const CLASS_NAME_SIDEBAR_COLLAPSE = 'sidebar-collapse'
const CLASS_NAME_SIDEBAR_OPEN = 'sidebar-open'

const SELECTOR_THEME_MANAGER = '.theme-manager'
const SELECTOR_THEME_SELECT = '[data-lte-theme]'
const SELECTOR_LAYOUT_TOGGLE = '[data-lte-layout]'
const SELECTOR_SIDEBAR_MODE_TOGGLE = '[data-lte-sidebar-mode]'
const SELECTOR_RESET_SETTINGS = '[data-lte-reset-settings]'

type ThemeSettings = {
  theme?: string
  layout?: 'fixed' | 'fluid'
  sidebarMode?: 'expanded' | 'collapsed' | 'auto'
}

const DefaultSettings: ThemeSettings = {
  layout: 'fixed',
  sidebarMode: 'expanded'
}

/**
 * Class Definition
 * ====================================================
 */

class ThemeManager {
  _element: HTMLElement
  _settings: ThemeSettings

  constructor(element: HTMLElement) {
    this._element = element
    this._settings = this.loadSettings()
    this.applySettings()
  }

  /**
   * Load settings from local storage
   */
  loadSettings(): ThemeSettings {
    const savedSettings = localStorage.getItem(LOCAL_STORAGE_KEY)
    return savedSettings ? JSON.parse(savedSettings) : DefaultSettings
  }

  /**
   * Save settings to local storage
   */
  saveSettings(): void {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(this._settings))
  }

  /**
   * Apply all settings
   */
  applySettings(): void {
    this.applyTheme()
    this.applyLayout()
    this.applySidebarMode()
  }

  /**
   * Apply theme
   */
  applyTheme(): void {
    if (this._settings.theme) {
      document.body.dataset.theme = this._settings.theme
      const event = new Event(EVENT_THEME_CHANGED)
      this._element.dispatchEvent(event)
    }
  }

  /**
   * Apply layout
   */
  applyLayout(): void {
    const layout = this._settings.layout || DefaultSettings.layout
    
    if (layout === 'fixed') {
      document.body.classList.add(CLASS_NAME_LAYOUT_FIXED)
      document.body.classList.remove(CLASS_NAME_LAYOUT_FLUID)
    } else {
      document.body.classList.add(CLASS_NAME_LAYOUT_FLUID)
      document.body.classList.remove(CLASS_NAME_LAYOUT_FIXED)
    }

    const event = new Event(EVENT_LAYOUT_CHANGED)
    this._element.dispatchEvent(event)
  }

  /**
   * Apply sidebar mode
   */
  applySidebarMode(): void {
    const sidebarMode = this._settings.sidebarMode || DefaultSettings.sidebarMode
    
    if (sidebarMode === 'expanded') {
      document.body.classList.remove(CLASS_NAME_SIDEBAR_COLLAPSE)
      document.body.classList.add(CLASS_NAME_SIDEBAR_OPEN)
    } else if (sidebarMode === 'collapsed') {
      document.body.classList.remove(CLASS_NAME_SIDEBAR_OPEN)
      document.body.classList.add(CLASS_NAME_SIDEBAR_COLLAPSE)
    } else if (sidebarMode === 'auto') {
      document.body.classList.add(CLASS_NAME_SIDEBAR_MINI)
    }

    const event = new Event(EVENT_SIDEBAR_MODE_CHANGED)
    this._element.dispatchEvent(event)
  }

  /**
   * Update theme
   */
  updateTheme(theme: string): void {
    this._settings.theme = theme
    this.saveSettings()
    this.applyTheme()
  }

  /**
   * Update layout
   */
  updateLayout(layout: 'fixed' | 'fluid'): void {
    this._settings.layout = layout
    this.saveSettings()
    this.applyLayout()
  }

  /**
   * Update sidebar mode
   */
  updateSidebarMode(mode: 'expanded' | 'collapsed' | 'auto'): void {
    this._settings.sidebarMode = mode
    this.saveSettings()
    this.applySidebarMode()
  }

  /**
   * Reset settings to default
   */
  resetSettings(): void {
    this._settings = DefaultSettings
    this.saveSettings()
    this.applySettings()
  }
}

/**
 * ------------------------------------------------------------------------
 * Data Api implementation
 * ------------------------------------------------------------------------
 */

onDOMContentLoaded(() => {
  const themeManagerElement = document.querySelector(SELECTOR_THEME_MANAGER) as HTMLElement | undefined

  if (themeManagerElement) {
    const themeManager = new ThemeManager(themeManagerElement)

    // Handle theme selection
    const themeSelects = document.querySelectorAll(SELECTOR_THEME_SELECT)
    themeSelects.forEach(select => {
      select.addEventListener('change', (event) => {
        const target = event.target as HTMLSelectElement
        themeManager.updateTheme(target.value)
      })
    })

    // Handle layout toggle
    const layoutToggles = document.querySelectorAll(SELECTOR_LAYOUT_TOGGLE)
    layoutToggles.forEach(toggle => {
      toggle.addEventListener('change', (event) => {
        const target = event.target as HTMLInputElement
        themeManager.updateLayout(target.checked ? 'fixed' : 'fluid')
      })
    })

    // Handle sidebar mode toggle
    const sidebarModeToggles = document.querySelectorAll(SELECTOR_SIDEBAR_MODE_TOGGLE)
    sidebarModeToggles.forEach(toggle => {
      toggle.addEventListener('change', (event) => {
        const target = event.target as HTMLInputElement
        if (target.checked) {
          themeManager.updateSidebarMode(target.value as 'expanded' | 'collapsed' | 'auto')
        }
      })
    })

    // Handle reset settings
    const resetButton = document.querySelector(SELECTOR_RESET_SETTINGS)
    resetButton?.addEventListener('click', () => {
      themeManager.resetSettings()
    })
  }
})

export default ThemeManager