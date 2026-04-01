/**
 * --------------------------------------------
 * @file AdminLTE theme-manager.ts
 * @description Theme manager for AdminLTE.
 * @license MIT
 * --------------------------------------------
 */

import { onDOMContentLoaded } from './util/index'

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

const STORAGE_KEY = 'adminlte.settings'

// Theme constants
const THEME_LIGHT = 'light'
const THEME_DARK = 'dark'
const THEME_SYSTEM = 'system'

// Layout constants
const LAYOUT_FIXED = 'fixed'
const LAYOUT_FLUID = 'fluid'

// Sidebar mode constants
const SIDEBAR_MODE_EXPANDED = 'expanded'
const SIDEBAR_MODE_COLLAPSED = 'collapsed'
const SIDEBAR_MODE_MINI = 'mini'

// CSS class names
const CLASS_NAME_THEME_DARK = 'dark-mode'
const CLASS_NAME_LAYOUT_FIXED = 'layout-fixed'
const CLASS_NAME_SIDEBAR_MINI = 'sidebar-mini'
const CLASS_NAME_SIDEBAR_COLLAPSE = 'sidebar-collapse'

/**
 * ------------------------------------------------------------------------
 * Types
 * ------------------------------------------------------------------------
 */

type Theme = typeof THEME_LIGHT | typeof THEME_DARK | typeof THEME_SYSTEM

type LayoutMode = typeof LAYOUT_FIXED | typeof LAYOUT_FLUID

type SidebarMode = typeof SIDEBAR_MODE_EXPANDED | typeof SIDEBAR_MODE_COLLAPSED | typeof SIDEBAR_MODE_MINI

type Settings = {
  theme: Theme
  layout: LayoutMode
  sidebarMode: SidebarMode
  fontSize: number
}

const DefaultSettings: Settings = {
  theme: THEME_LIGHT,
  layout: LAYOUT_FLUID,
  sidebarMode: SIDEBAR_MODE_EXPANDED,
  fontSize: 16
}

/**
 * Class Definition
 * ====================================================
 */

class ThemeManager {
  private _settings: Settings

  constructor() {
    this._settings = this.loadSettings()
  }

  /**
   * Load settings from localStorage
   */
  private loadSettings(): Settings {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        return { ...DefaultSettings, ...JSON.parse(stored) }
      }
    } catch (error) {
      console.error('Failed to load settings from localStorage:', error)
    }
    return DefaultSettings
  }

  /**
   * Save settings to localStorage
   */
  private saveSettings(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this._settings))
    } catch (error) {
      console.error('Failed to save settings to localStorage:', error)
    }
  }

  /**
   * Apply current settings
   */
  applySettings(): void {
    this.applyTheme()
    this.applyLayout()
    this.applySidebarMode()
    this.applyFontSize()
  }

  /**
   * Apply theme
   */
  private applyTheme(): void {
    const root = document.documentElement
    const body = document.body

    // Remove existing theme classes
    body.classList.remove(CLASS_NAME_THEME_DARK)

    // Determine the actual theme to apply
    let themeToApply = this._settings.theme
    if (themeToApply === THEME_SYSTEM) {
      themeToApply = window.matchMedia('(prefers-color-scheme: dark)').matches ? THEME_DARK : THEME_LIGHT
    }

    // Apply theme class
    if (themeToApply === THEME_DARK) {
      body.classList.add(CLASS_NAME_THEME_DARK)
    }

    // Dispatch event
    const event = new CustomEvent(EVENT_THEME_CHANGED, { detail: { theme: themeToApply } })
    root.dispatchEvent(event)
  }

  /**
   * Apply layout mode
   */
  private applyLayout(): void {
    const root = document.documentElement
    const body = document.body

    // Remove existing layout classes
    body.classList.remove(CLASS_NAME_LAYOUT_FIXED)

    // Apply layout class
    if (this._settings.layout === LAYOUT_FIXED) {
      body.classList.add(CLASS_NAME_LAYOUT_FIXED)
    }

    // Dispatch event
    const event = new CustomEvent(EVENT_LAYOUT_CHANGED, { detail: { layout: this._settings.layout } })
    root.dispatchEvent(event)
  }

  /**
   * Apply sidebar mode
   */
  private applySidebarMode(): void {
    const root = document.documentElement
    const body = document.body

    // Remove existing sidebar classes
    body.classList.remove(CLASS_NAME_SIDEBAR_MINI, CLASS_NAME_SIDEBAR_COLLAPSE)

    // Apply sidebar classes
    switch (this._settings.sidebarMode) {
      case SIDEBAR_MODE_MINI:
        body.classList.add(CLASS_NAME_SIDEBAR_MINI)
        break
      case SIDEBAR_MODE_COLLAPSED:
        body.classList.add(CLASS_NAME_SIDEBAR_COLLAPSE)
        break
      case SIDEBAR_MODE_EXPANDED:
      default:
        // No additional classes needed for expanded mode
        break
    }

    // Dispatch event
    const event = new CustomEvent(EVENT_SIDEBAR_MODE_CHANGED, { detail: { sidebarMode: this._settings.sidebarMode } })
    root.dispatchEvent(event)
  }

  /**
   * Apply font size
   */
  private applyFontSize(): void {
    const root = document.documentElement
    root.style.fontSize = `${this._settings.fontSize}px`
  }

  /**
   * Set theme
   */
  setTheme(theme: Theme): void {
    this._settings.theme = theme
    this.saveSettings()
    this.applyTheme()
  }

  /**
   * Set layout mode
   */
  setLayout(layout: LayoutMode): void {
    this._settings.layout = layout
    this.saveSettings()
    this.applyLayout()
  }

  /**
   * Set sidebar mode
   */
  setSidebarMode(mode: SidebarMode): void {
    this._settings.sidebarMode = mode
    this.saveSettings()
    this.applySidebarMode()
  }

  /**
   * Set font size
   */
  setFontSize(size: number): void {
    this._settings.fontSize = Math.max(12, Math.min(24, size)) // Clamp between 12px and 24px
    this.saveSettings()
    this.applyFontSize()
  }

  /**
   * Get current settings
   */
  getSettings(): Settings {
    return { ...this._settings }
  }

  /**
   * Reset settings to default values
   */
  resetSettings(): void {
    this._settings = { ...DefaultSettings }
    this.saveSettings()
  }
}

/**
 * ------------------------------------------------------------------------
 * Data Api implementation
 * ------------------------------------------------------------------------
 */

onDOMContentLoaded(() => {
  const themeManager = new ThemeManager()
  themeManager.applySettings()

  // Expose to global scope for easy access
  ;(window as any).AdminLTE = (window as any).AdminLTE || {}
  ;(window as any).AdminLTE.ThemeManager = themeManager

  // Add event listener for system theme changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (themeManager.getSettings().theme === THEME_SYSTEM) {
      themeManager.applyTheme()
    }
  })

  // Initialize theme manager controls
  const themeSelectors = document.querySelectorAll('[data-lte-theme]')
  themeSelectors.forEach(selector => {
    selector.addEventListener('click', (event) => {
      const target = event.currentTarget as HTMLElement
      const theme = target.dataset.lteTheme as Theme
      if (theme) {
        themeManager.setTheme(theme)
      }
    })
  })

  // Initialize layout controls
  const layoutSelectors = document.querySelectorAll('[data-lte-layout]')
  layoutSelectors.forEach(selector => {
    selector.addEventListener('click', (event) => {
      const target = event.currentTarget as HTMLElement
      const layout = target.dataset.lteLayout as LayoutMode
      if (layout) {
        themeManager.setLayout(layout)
      }
    })
  })

  // Initialize sidebar mode controls
  const sidebarModeSelectors = document.querySelectorAll('[data-lte-sidebar-mode]')
  sidebarModeSelectors.forEach(selector => {
    selector.addEventListener('click', (event) => {
      const target = event.currentTarget as HTMLElement
      const mode = target.dataset.lteSidebarMode as SidebarMode
      if (mode) {
        themeManager.setSidebarMode(mode)
      }
    })
  })

  // Initialize font size controls
  const fontSizeSelectors = document.querySelectorAll('[data-lte-font-size]')
  fontSizeSelectors.forEach(selector => {
    selector.addEventListener('click', (event) => {
      const target = event.currentTarget as HTMLElement
      const size = parseInt(target.dataset.lteFontSize || '16', 10)
      themeManager.setFontSize(size)
    })
  })

  // Initialize font size slider
  const fontSizeSlider = document.querySelector('[data-lte-font-size-slider]') as HTMLInputElement | null
  if (fontSizeSlider) {
    fontSizeSlider.value = themeManager.getSettings().fontSize.toString()
    fontSizeSlider.addEventListener('input', (event) => {
      const target = event.currentTarget as HTMLInputElement
      const size = parseInt(target.value, 10)
      themeManager.setFontSize(size)
    })
  }
})

export default ThemeManager
