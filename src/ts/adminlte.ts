import { onDOMContentLoaded } from './util/index.js'
import Layout from './layout.js'
import CardWidget from './card-widget.js'
import Treeview from './treeview.js'
import DirectChat from './direct-chat.js'
import FullScreen from './fullscreen.js'
import PushMenu from './push-menu.js'
import { initAccessibility } from './accessibility.js'
import i18n from '../i18n/i18n.js'

/**
 * AdminLTE v4.0.0-rc5
 * Author: Colorlib
 * Website: AdminLTE.io <https://adminlte.io>
 * License: Open source - MIT <https://opensource.org/licenses/MIT>
 */

onDOMContentLoaded(() => {
  /**
   * Initialize i18n
   * -------------------------------
   */
  i18n.init().then(() => {
    // Update all text elements
    updateTextElements()
    // Create language selector
    createLanguageSelector()
  })
  
  /**
   * Initialize AdminLTE Core Components
   * -------------------------------
   */
  const layout = new Layout(document.body)
  layout.holdTransition()
  
  /**
   * Initialize Accessibility Features - WCAG 2.1 AA Compliance
   * --------------------------------------------------------
   */
  const accessibilityManager = initAccessibility({
    announcements: true,
    skipLinks: true,
    focusManagement: true,
    keyboardNavigation: true,
    reducedMotion: true
  })
  
  // Add semantic landmarks
  accessibilityManager.addLandmarks()
  
  // Mark app as loaded after initialization
  setTimeout(() => {
    document.body.classList.add('app-loaded')
  }, 400)
})

/**
 * Update text elements with translations
 * -------------------------------
 */
function updateTextElements() {
  const elements = document.querySelectorAll('[data-i18n]')
  elements.forEach(element => {
    const key = element.getAttribute('data-i18n')
    if (key) {
      element.textContent = i18n.t(key)
    }
  })
}

/**
 * Create language selector
 * -------------------------------
 */
function createLanguageSelector() {
  // Create language selector element
  const selector = document.createElement('div')
  selector.className = 'language-selector'
  selector.innerHTML = `
    <label for="language-select" class="form-label me-2">${i18n.t('labels.language')}</label>
    <select id="language-select" class="form-select form-select-sm">
      <option value="en" ${i18n.language === 'en' ? 'selected' : ''}>English</option>
      <option value="zh" ${i18n.language === 'zh' ? 'selected' : ''}>中文</option>
    </select>
  `
  
  // Add to navbar right menu
  const navbarRight = document.querySelector('.navbar-nav.ms-auto')
  if (navbarRight) {
    navbarRight.append(selector)
  }
  
  // Add event listener for language change
  const select = document.getElementById('language-select')
  if (select) {
    select.addEventListener('change', (e) => {
      const lng = (e.target as HTMLSelectElement).value
      i18n.changeLanguage(lng).then(() => {
        updateTextElements()
        // Update selector label
        selector.querySelector('label')!.textContent = i18n.t('labels.language')
      })
    })
  }
}

export {
  Layout,
  CardWidget,
  Treeview,
  DirectChat,
  FullScreen,
  PushMenu,
  initAccessibility
}
