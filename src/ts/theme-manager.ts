/**
 * --------------------------------------------
 * @file AdminLTE theme-manager.ts
 * @description Theme and settings manager for AdminLTE.
 * @license MIT
 * --------------------------------------------
 */



/**
 * ------------------------------------------------------------------------
 * Constants
 * ------------------------------------------------------------------------
 */

const STORAGE_KEY = 'adminlte-settings'
const CLASS_NAME_THEME_LIGHT = 'theme-light'
const CLASS_NAME_THEME_DARK = 'theme-dark'
const CLASS_NAME_LAYOUT_FIXED = 'layout-fixed'
const CLASS_NAME_LAYOUT_FLUID = 'layout-fluid'
const CLASS_NAME_SIDEBAR_EXPANDED = 'sidebar-expanded'
const CLASS_NAME_SIDEBAR_COLLAPSED = 'sidebar-collapsed'
const CLASS_NAME_SIDEBAR_AUTO = 'sidebar-auto'

/**
 * ------------------------------------------------------------------------
 * Types
 * ------------------------------------------------------------------------
 */

type Theme = 'light' | 'dark'
type LayoutMode = 'fixed' | 'fluid'
type SidebarMode = 'expanded' | 'collapsed' | 'auto'

interface Settings {
  theme: Theme
  layout: LayoutMode
  sidebar: SidebarMode
  fontSize: number
}

/**
 * Class Definition
 * ====================================================
 */

class ThemeManager {
  private _element: HTMLElement
  private _settings: Settings
  private _panel: HTMLElement | null = null

  constructor(element: HTMLElement) {
    this._element = element
    this._settings = this._loadSettings()
    // Apply settings immediately to avoid flash of default style
    this._applySettings()
    // Initialize the rest of the theme manager after DOM content is loaded
    document.addEventListener('DOMContentLoaded', () => {
      this._createPanel()
      this._bindEvents()
    })
  }

  /**
   * Initialize theme manager
   */
  private _init(): void {
    this._applySettings()
    this._createPanel()
    this._bindEvents()
  }

  /**
   * Load settings from localStorage
   */
  private _loadSettings(): Settings {
    const defaultSettings: Settings = {
      theme: 'light',
      layout: 'fixed',
      sidebar: 'expanded',
      fontSize: 16
    }

    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        return { ...defaultSettings, ...JSON.parse(stored) }
      }
    } catch (error) {
      console.error('Failed to load settings from localStorage:', error)
    }

    return defaultSettings
  }

  /**
   * Save settings to localStorage
   */
  private _saveSettings(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this._settings))
    } catch (error) {
      console.error('Failed to save settings to localStorage:', error)
    }
  }

  /**
   * Apply settings to the DOM
   */
  private _applySettings(): void {
    // Apply theme
    this._element.classList.remove(CLASS_NAME_THEME_LIGHT, CLASS_NAME_THEME_DARK)
    this._element.classList.add(this._settings.theme === 'light' ? CLASS_NAME_THEME_LIGHT : CLASS_NAME_THEME_DARK)

    // Apply layout
    this._element.classList.remove(CLASS_NAME_LAYOUT_FIXED, CLASS_NAME_LAYOUT_FLUID)
    this._element.classList.add(this._settings.layout === 'fixed' ? CLASS_NAME_LAYOUT_FIXED : CLASS_NAME_LAYOUT_FLUID)

    // Apply sidebar mode
    this._element.classList.remove(CLASS_NAME_SIDEBAR_EXPANDED, CLASS_NAME_SIDEBAR_COLLAPSED, CLASS_NAME_SIDEBAR_AUTO)
    this._element.classList.add(
      this._settings.sidebar === 'expanded' ? CLASS_NAME_SIDEBAR_EXPANDED :
      this._settings.sidebar === 'collapsed' ? CLASS_NAME_SIDEBAR_COLLAPSED :
      CLASS_NAME_SIDEBAR_AUTO
    )

    // Apply font size
    document.documentElement.style.fontSize = `${this._settings.fontSize}px`
  }

  /**
   * Create settings panel
   */
  private _createPanel(): void {
    const panelHTML = `
      <div class="theme-settings-panel" id="themeSettingsPanel">
        <div class="theme-settings-header">
          <h5>Settings</h5>
          <button class="theme-settings-close" id="themeSettingsClose">×</button>
        </div>
        <div class="theme-settings-content">
          <!-- Theme Selector -->
          <div class="setting-item">
            <label for="themeSelector">Theme</label>
            <select id="themeSelector" class="form-control">
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </div>

          <!-- Layout Selector -->
          <div class="setting-item">
            <label for="layoutSelector">Layout</label>
            <select id="layoutSelector" class="form-control">
              <option value="fixed">Fixed</option>
              <option value="fluid">Fluid</option>
            </select>
          </div>

          <!-- Sidebar Mode Selector -->
          <div class="setting-item">
            <label for="sidebarSelector">Sidebar Mode</label>
            <select id="sidebarSelector" class="form-control">
              <option value="expanded">Expanded</option>
              <option value="collapsed">Collapsed</option>
              <option value="auto">Auto</option>
            </select>
          </div>

          <!-- Font Size Slider -->
          <div class="setting-item">
            <label for="fontSizeSlider">Font Size: <span id="fontSizeValue">${this._settings.fontSize}px</span></label>
            <input type="range" id="fontSizeSlider" class="form-range" min="12" max="24" value="${this._settings.fontSize}">
          </div>
        </div>
      </div>
      <button class="theme-settings-toggle" id="themeSettingsToggle">⚙️</button>
    `

    this._element.insertAdjacentHTML('beforeend', panelHTML)
    this._panel = document.getElementById('themeSettingsPanel')

    // Set initial values
    ;(document.getElementById('themeSelector') as HTMLSelectElement).value = this._settings.theme
    ;(document.getElementById('layoutSelector') as HTMLSelectElement).value = this._settings.layout
    ;(document.getElementById('sidebarSelector') as HTMLSelectElement).value = this._settings.sidebar
    ;(document.getElementById('fontSizeSlider') as HTMLInputElement).value = this._settings.fontSize.toString()
  }

  /**
   * Bind events
   */
  private _bindEvents(): void {
    // Toggle panel
    const toggleBtn = document.getElementById('themeSettingsToggle')
    const closeBtn = document.getElementById('themeSettingsClose')

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        this._panel?.classList.toggle('open')
      })
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        this._panel?.classList.remove('open')
      })
    }

    // Theme change
    const themeSelector = document.getElementById('themeSelector') as HTMLSelectElement
    if (themeSelector) {
      themeSelector.addEventListener('change', (e) => {
        this._settings.theme = e.target.value as Theme
        this._applySettings()
        this._saveSettings()
      })
    }

    // Layout change
    const layoutSelector = document.getElementById('layoutSelector') as HTMLSelectElement
    if (layoutSelector) {
      layoutSelector.addEventListener('change', (e) => {
        this._settings.layout = e.target.value as LayoutMode
        this._applySettings()
        this._saveSettings()
      })
    }

    // Sidebar mode change
    const sidebarSelector = document.getElementById('sidebarSelector') as HTMLSelectElement
    if (sidebarSelector) {
      sidebarSelector.addEventListener('change', (e) => {
        this._settings.sidebar = e.target.value as SidebarMode
        this._applySettings()
        this._saveSettings()
      })
    }

    // Font size change
    const fontSizeSlider = document.getElementById('fontSizeSlider') as HTMLInputElement
    const fontSizeValue = document.getElementById('fontSizeValue')
    if (fontSizeSlider && fontSizeValue) {
      fontSizeSlider.addEventListener('input', (e) => {
        const value = parseInt(e.target.value)
        this._settings.fontSize = value
        fontSizeValue.textContent = `${value}px`
        this._applySettings()
        this._saveSettings()
      })
    }

    // Close panel when clicking outside
    document.addEventListener('click', (e) => {
      if (this._panel && !this._panel.contains(e.target as Node) && !toggleBtn?.contains(e.target as Node)) {
        this._panel.classList.remove('open')
      }
    })
  }

  /**
   * Get current settings
   */
  getSettings(): Settings {
    return { ...this._settings }
  }

  /**
   * Set theme
   */
  setTheme(theme: Theme): void {
    this._settings.theme = theme
    this._applySettings()
    this._saveSettings()
  }

  /**
   * Set layout mode
   */
  setLayoutMode(mode: LayoutMode): void {
    this._settings.layout = mode
    this._applySettings()
    this._saveSettings()
  }

  /**
   * Set sidebar mode
   */
  setSidebarMode(mode: SidebarMode): void {
    this._settings.sidebar = mode
    this._applySettings()
    this._saveSettings()
  }

  /**
   * Set font size
   */
  setFontSize(size: number): void {
    this._settings.fontSize = size
    this._applySettings()
    this._saveSettings()
  }
}

/**
 * Initialize theme manager on DOM content loaded
 */
onDOMContentLoaded(() => {
  new ThemeManager(document.body)
})

export default ThemeManager
