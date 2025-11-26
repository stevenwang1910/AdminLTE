// CMS Core JavaScript - General utilities and common functionality

class CMSManager {
  constructor() {
    this.dataManager = window.cmsDataManager;
    this.init();
  }

  init() {
    this.bindGlobalEvents();
    this.setupNavigation();
    this.setupLogout();
  }

  bindGlobalEvents() {
    // Global alert system
    window.showAlert = (message, type = 'info', duration = 3000) => {
      this.showAlert(message, type, duration);
    };

    // Global confirmation dialog
    window.showConfirm = (message, callback) => {
      this.showConfirm(message, callback);
    };

    // Global loading indicator
    window.showLoading = (show = true) => {
      this.showLoading(show);
    };
  }

  setupNavigation() {
    // Set active navigation item based on current page
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href && href.includes(currentPage)) {
        // Remove active class from all nav items
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        document.querySelectorAll('.nav-item').forEach(li => li.classList.remove('menu-open'));
        
        // Add active class to current item
        link.classList.add('active');
        
        // Open parent menu if in submenu
        const parentMenu = link.closest('.nav-treeview');
        if (parentMenu) {
          const parentItem = parentMenu.closest('.nav-item');
          if (parentItem) {
            parentItem.classList.add('menu-open');
            const parentLink = parentItem.querySelector('.nav-link');
            if (parentLink) {
              parentLink.classList.add('active');
            }
          }
        }
      }
    });
  }

  setupLogout() {
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.logout();
      });
    }
  }

  logout() {
    if (confirm('确定要退出登录吗？')) {
      // Clear any session data
      sessionStorage.clear();
      localStorage.removeItem('cms_user');
      
      // Redirect to login page
      window.location.href = '../login.html';
    }
  }

  showAlert(message, type = 'info', duration = 3000) {
    // Remove existing alerts
    const existingAlerts = document.querySelectorAll('.cms-alert');
    existingAlerts.forEach(alert => alert.remove());

    // Create alert element
    const alertDiv = document.createElement('div');
    alertDiv.className = `cms-alert alert alert-${type} alert-dismissible fade show position-fixed`;
    alertDiv.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    alertDiv.innerHTML = `
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    document.body.appendChild(alertDiv);

    // Auto remove after duration
    if (duration > 0) {
      setTimeout(() => {
        if (alertDiv.parentNode) {
          alertDiv.remove();
        }
      }, duration);
    }
  }

  showConfirm(message, callback) {
    if (confirm(message)) {
      callback(true);
    } else {
      callback(false);
    }
  }

  showLoading(show = true) {
    let loadingElement = document.getElementById('cms-loading');
    
    if (show) {
      if (!loadingElement) {
        loadingElement = document.createElement('div');
        loadingElement.id = 'cms-loading';
        loadingElement.className = 'position-fixed top-50 start-50 translate-middle';
        loadingElement.style.cssText = 'z-index: 9999;';
        loadingElement.innerHTML = `
          <div class="spinner-border text-primary" role="status">
            <span class="visually-hidden">加载中...</span>
          </div>
          <div class="text-center mt-2">
            <small class="text-muted">加载中...</small>
          </div>
        `;
        document.body.appendChild(loadingElement);
      }
      loadingElement.style.display = 'block';
    } else if (loadingElement) {
      loadingElement.style.display = 'none';
    }
  }

  // Utility functions
  static escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  static stripHtml(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  }

  static formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  static generateSlug(text) {
    return text
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  static getQueryParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
  }

  static setQueryParam(param, value) {
    const url = new URL(window.location);
    if (value) {
      url.searchParams.set(param, value);
    } else {
      url.searchParams.delete(param);
    }
    window.history.replaceState({}, '', url);
  }
}

// Initialize CMS when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.cmsManager = new CMSManager();
});