// Articles Management JavaScript

class ArticlesManager {
  constructor() {
    this.dataManager = window.cmsDataManager;
    this.currentFilters = {
      category_id: '',
      status: '',
      search: ''
    };
    this.selectedArticles = new Set();
    this.init();
  }

  init() {
    this.bindEvents();
    this.loadArticles();
    this.loadFilters();
  }

  bindEvents() {
    // Filter events
    document.getElementById('category-filter')?.addEventListener('change', (e) => {
      this.currentFilters.category_id = e.target.value;
      this.loadArticles();
    });

    document.getElementById('status-filter')?.addEventListener('change', (e) => {
      this.currentFilters.status = e.target.value;
      this.loadArticles();
    });

    document.getElementById('search-input')?.addEventListener('input', (e) => {
      this.currentFilters.search = e.target.value;
      this.loadArticles();
    });

    // Batch operations
    document.getElementById('select-all')?.addEventListener('change', (e) => {
      this.toggleSelectAll(e.target.checked);
    });

    document.getElementById('batch-delete')?.addEventListener('click', () => {
      this.batchDelete();
    });

    // Individual article actions
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('edit-article')) {
        const articleId = e.target.dataset.id;
        this.editArticle(articleId);
      } else if (e.target.classList.contains('delete-article')) {
        const articleId = e.target.dataset.id;
        this.deleteArticle(articleId);
      } else if (e.target.classList.contains('preview-article')) {
        const articleId = e.target.dataset.id;
        this.previewArticle(articleId);
      } else if (e.target.classList.contains('toggle-status')) {
        const articleId = e.target.dataset.id;
        this.toggleArticleStatus(articleId);
      }
    });

    // Article selection
    document.addEventListener('change', (e) => {
      if (e.target.classList.contains('article-checkbox')) {
        const articleId = parseInt(e.target.value);
        if (e.target.checked) {
          this.selectedArticles.add(articleId);
        } else {
          this.selectedArticles.delete(articleId);
        }
        this.updateBatchOperations();
      }
    });
  }

  loadFilters() {
    // Load categories for filter
    const categories = this.dataManager.getCategories();
    const categoryFilter = document.getElementById('category-filter');
    if (categoryFilter) {
      categoryFilter.innerHTML = '<option value="">所有分类</option>';
      categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category.id;
        option.textContent = category.name;
        categoryFilter.appendChild(option);
      });
    }
  }

  loadArticles() {
    try {
      const articles = this.dataManager.getArticles(this.currentFilters);
      this.renderArticles(articles);
    } catch (error) {
      console.error('加载文章失败:', error);
      this.showAlert('加载文章失败: ' + error.message, 'danger');
    }
  }

  renderArticles(articles) {
    const tbody = document.getElementById('articles-table-body');
    if (!tbody) return;

    if (articles.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="8" class="text-center text-muted">
            <i class="bi bi-inbox"></i> 暂无文章
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = articles.map(article => `
      <tr>
        <td>
          <input type="checkbox" class="form-check-input article-checkbox" value="${article.id}">
        </td>
        <td>${article.id}</td>
        <td>
          <div class="d-flex align-items-center">
            ${article.cover ? 
              `<img src="${article.cover}" alt="封面" class="rounded me-2" style="width: 50px; height: 40px; object-fit: cover;">` :
              `<div class="bg-light rounded me-2 d-flex align-items-center justify-content-center" style="width: 50px; height: 40px;">
                <i class="bi bi-image text-muted"></i>
              </div>`
            }
            <div>
              <div class="fw-semibold">${this.escapeHtml(article.title)}</div>
              <small class="text-muted text-truncate-2" style="max-width: 200px;">
                ${this.stripHtml(article.content).substring(0, 100)}
              </small>
            </div>
          </div>
        </td>
        <td>
          <span class="badge bg-info">${article.category_name}</span>
        </td>
        <td>
          ${article.tags.map(tag => `<span class="badge bg-secondary me-1">${tag.name}</span>`).join('')}
        </td>
        <td>${article.author_name}</td>
        <td>
          <span class="article-status ${article.status}">
            ${article.status === 'published' ? '已发布' : '草稿'}
          </span>
        </td>
        <td>
          <div class="btn-group btn-group-sm" role="group">
            <button type="button" class="btn btn-outline-primary preview-article" data-id="${article.id}" title="预览">
              <i class="bi bi-eye"></i>
            </button>
            <button type="button" class="btn btn-outline-secondary edit-article" data-id="${article.id}" title="编辑">
              <i class="bi bi-pencil"></i>
            </button>
            <button type="button" class="btn btn-outline-success toggle-status" data-id="${article.id}" title="${article.status === 'published' ? '设为草稿' : '发布'}">
              <i class="bi bi-${article.status === 'published' ? 'toggle-off' : 'toggle-on'}"></i>
            </button>
            <button type="button" class="btn btn-outline-danger delete-article" data-id="${article.id}" title="删除">
              <i class="bi bi-trash"></i>
            </button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  toggleSelectAll(checked) {
    const checkboxes = document.querySelectorAll('.article-checkbox');
    checkboxes.forEach(checkbox => {
      checkbox.checked = checked;
      const articleId = parseInt(checkbox.value);
      if (checked) {
        this.selectedArticles.add(articleId);
      } else {
        this.selectedArticles.delete(articleId);
      }
    });
    this.updateBatchOperations();
  }

  updateBatchOperations() {
    const batchOperations = document.querySelector('.batch-operations');
    const selectedCount = document.getElementById('selected-count');
    
    if (this.selectedArticles.size > 0) {
      batchOperations?.classList.add('show');
      if (selectedCount) {
        selectedCount.textContent = this.selectedArticles.size;
      }
    } else {
      batchOperations?.classList.remove('show');
    }
  }

  editArticle(id) {
    window.location.href = `article-create.html?id=${id}`;
  }

  async deleteArticle(id) {
    if (confirm('确定要删除这篇文章吗？此操作不可恢复。')) {
      try {
        this.dataManager.deleteArticle(id);
        this.showAlert('文章删除成功', 'success');
        this.loadArticles();
      } catch (error) {
        this.showAlert('删除文章失败: ' + error.message, 'danger');
      }
    }
  }

  toggleArticleStatus(id) {
    try {
      const article = this.dataManager.getArticle(id);
      if (!article) {
        throw new Error('文章不存在');
      }
      
      const newStatus = article.status === 'published' ? 'draft' : 'published';
      this.dataManager.updateArticle(id, { status: newStatus });
      
      this.showAlert(`文章已${newStatus === 'published' ? '发布' : '设为草稿'}`, 'success');
      this.loadArticles();
    } catch (error) {
      this.showAlert('更新文章状态失败: ' + error.message, 'danger');
    }
  }

  previewArticle(id) {
    try {
      const article = this.dataManager.getArticle(id);
      if (!article) {
        throw new Error('文章不存在');
      }
      
      this.showArticlePreview(article);
    } catch (error) {
      this.showAlert('预览文章失败: ' + error.message, 'danger');
    }
  }

  showArticlePreview(article) {
    const modal = document.createElement('div');
    modal.className = 'modal fade article-preview-modal';
    modal.innerHTML = `
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">文章预览</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <div class="article-preview-content">
              <div class="article-preview-header">
                <h1 class="article-preview-title">${this.escapeHtml(article.title)}</h1>
                <div class="article-preview-meta">
                  <span><i class="bi bi-person"></i> ${article.author_name}</span>
                  <span class="ms-3"><i class="bi bi-calendar"></i> ${this.formatDate(article.created_at)}</span>
                  <span class="ms-3"><i class="bi bi-tag"></i> ${article.category_name}</span>
                  ${article.tags.length > 0 ? `<span class="ms-3"><i class="bi bi-hash"></i> ${article.tags.map(tag => tag.name).join(', ')}</span>` : ''}
                </div>
              </div>
              ${article.cover ? `<img src="${article.cover}" alt="文章封面" class="article-preview-cover">` : ''}
              <div class="article-preview-body">
                ${article.content}
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">关闭</button>
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
    const bsModal = new bootstrap.Modal(modal);
    bsModal.show();
    
    modal.addEventListener('hidden.bs.modal', () => {
      document.body.removeChild(modal);
    });
  }

  batchDelete() {
    if (this.selectedArticles.size === 0) {
      this.showAlert('请选择要删除的文章', 'warning');
      return;
    }
    
    if (confirm(`确定要删除选中的 ${this.selectedArticles.size} 篇文章吗？此操作不可恢复。`)) {
      try {
        const ids = Array.from(this.selectedArticles);
        this.dataManager.deleteArticles(ids);
        this.selectedArticles.clear();
        this.showAlert('批量删除成功', 'success');
        this.loadArticles();
      } catch (error) {
        this.showAlert('批量删除失败: ' + error.message, 'danger');
      }
    }
  }

  // Utility methods
  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  stripHtml(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  }

  formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN') + ' ' + date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
  }

  showAlert(message, type = 'info') {
    const alertContainer = document.getElementById('alert-container') || this.createAlertContainer();
    
    const alert = document.createElement('div');
    alert.className = `alert alert-${type} alert-dismissible fade show`;
    alert.innerHTML = `
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    alertContainer.appendChild(alert);
    
    // Auto-dismiss after 5 seconds
    setTimeout(() => {
      if (alert.parentNode) {
        alert.parentNode.removeChild(alert);
      }
    }, 5000);
  }

  createAlertContainer() {
    const container = document.createElement('div');
    container.id = 'alert-container';
    container.className = 'position-fixed top-0 end-0 p-3';
    container.style.zIndex = '9999';
    document.body.appendChild(container);
    return container;
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new ArticlesManager();
});