// Categories Management JavaScript

class CategoriesManager {
  constructor() {
    this.dataManager = window.cmsDataManager;
    this.init();
  }

  init() {
    this.bindEvents();
    this.loadCategories();
  }

  bindEvents() {
    // Create category form
    document.getElementById('category-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      this.createCategory();
    });

    // Edit category modal events
    document.getElementById('save-category')?.addEventListener('click', () => {
      this.saveCategoryEdit();
    });

    // Category actions
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('edit-category') || e.target.closest('.edit-category')) {
        const categoryId = e.target.dataset.id || e.target.closest('.edit-category').dataset.id;
        this.editCategory(categoryId);
      } else if (e.target.classList.contains('delete-category') || e.target.closest('.delete-category')) {
        const categoryId = e.target.dataset.id || e.target.closest('.delete-category').dataset.id;
        this.deleteCategory(categoryId);
      }
    });
  }

  loadCategories() {
    try {
      const categories = this.dataManager.getCategories();
      this.renderCategoryTree(categories);
      this.updateParentCategorySelects(categories);
    } catch (error) {
      console.error('加载分类失败:', error);
      this.showAlert('加载分类失败: ' + error.message, 'danger');
    }
  }

  renderCategoryTree(categories) {
    const treeContainer = document.getElementById('category-tree');
    if (!treeContainer) return;

    const categoryTree = this.dataManager.buildCategoryTree(categories);
    
    if (categoryTree.length === 0) {
      treeContainer.innerHTML = `
        <div class="text-center text-muted py-4">
          <i class="bi bi-folder2-open" style="font-size: 3rem;"></i>
          <p class="mt-2">暂无分类</p>
        </div>
      `;
      return;
    }

    treeContainer.innerHTML = this.buildCategoryTreeHTML(categoryTree);
  }

  buildCategoryTreeHTML(categories, level = 0) {
    return categories.map(category => {
      const marginLeft = level * 2;
      const hasChildren = category.children && category.children.length > 0;
      const articleCount = this.getCategoryArticleCount(category.id);
      
      return `
        <div class="category-tree-item" style="margin-left: ${marginLeft}rem;">
          <div class="category-info">
            <i class="bi bi-${hasChildren ? 'folder2' : 'file-earmark-text'} text-primary me-2"></i>
            <span class="fw-medium">${this.escapeHtml(category.name)}</span>
            ${articleCount > 0 ? `<span class="badge bg-secondary ms-2">${articleCount}篇文章</span>` : ''}
          </div>
          <div class="category-actions">
            <button class="btn btn-sm btn-outline-primary edit-category" data-id="${category.id}" title="编辑">
              <i class="bi bi-pencil"></i>
            </button>
            <button class="btn btn-sm btn-outline-danger delete-category" data-id="${category.id}" title="删除">
              <i class="bi bi-trash"></i>
            </button>
          </div>
        </div>
        ${hasChildren ? this.buildCategoryTreeHTML(category.children, level + 1) : ''}
      `;
    }).join('');
  }

  getCategoryArticleCount(categoryId) {
    const articles = this.dataManager.getArticles();
    return articles.filter(article => article.category_id === categoryId).length;
  }

  updateParentCategorySelects(categories) {
    const parentSelects = [
      document.getElementById('parent-category'),
      document.getElementById('edit-parent-category')
    ].filter(Boolean);

    parentSelects.forEach(select => {
      if (!select) return;
      
      select.innerHTML = '<option value="">无（顶级分类）</option>';
      categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category.id;
        option.textContent = category.name;
        select.appendChild(option);
      });
    });
  }

  createCategory() {
    try {
      const name = document.getElementById('category-name').value.trim();
      const parentId = document.getElementById('parent-category').value;

      if (!name) {
        this.showAlert('请输入分类名称', 'warning');
        return;
      }

      const categoryData = {
        name: name,
        parent_id: parentId ? parseInt(parentId) : null
      };

      this.dataManager.createCategory(categoryData);
      this.showAlert('分类创建成功！', 'success');
      
      // Reset form
      document.getElementById('category-form').reset();
      
      // Reload categories
      this.loadCategories();
    } catch (error) {
      console.error('创建分类失败:', error);
      this.showAlert('创建分类失败: ' + error.message, 'danger');
    }
  }

  editCategory(id) {
    try {
      const category = this.dataManager.getCategory(id);
      if (!category) {
        throw new Error('分类不存在');
      }

      // Fill edit form
      document.getElementById('edit-category-id').value = category.id;
      document.getElementById('edit-category-name').value = category.name;
      document.getElementById('edit-parent-category').value = category.parent_id || '';

      // Show modal
      const modal = new bootstrap.Modal(document.getElementById('editCategoryModal'));
      modal.show();
    } catch (error) {
      console.error('编辑分类失败:', error);
      this.showAlert('编辑分类失败: ' + error.message, 'danger');
    }
  }

  saveCategoryEdit() {
    try {
      const id = document.getElementById('edit-category-id').value;
      const name = document.getElementById('edit-category-name').value.trim();
      const parentId = document.getElementById('edit-parent-category').value;

      if (!name) {
        this.showAlert('请输入分类名称', 'warning');
        return;
      }

      const categoryData = {
        name: name,
        parent_id: parentId ? parseInt(parentId) : null
      };

      this.dataManager.updateCategory(id, categoryData);
      this.showAlert('分类更新成功！', 'success');
      
      // Hide modal
      bootstrap.Modal.getInstance(document.getElementById('editCategoryModal')).hide();
      
      // Reload categories
      this.loadCategories();
    } catch (error) {
      console.error('更新分类失败:', error);
      this.showAlert('更新分类失败: ' + error.message, 'danger');
    }
  }

  deleteCategory(id) {
    try {
      const category = this.dataManager.getCategory(id);
      if (!category) {
        throw new Error('分类不存在');
      }

      if (confirm(`确定要删除分类 "${category.name}" 吗？`)) {
        this.dataManager.deleteCategory(id);
        this.showAlert('分类删除成功！', 'success');
        this.loadCategories();
      }
    } catch (error) {
      console.error('删除分类失败:', error);
      this.showAlert('删除分类失败: ' + error.message, 'danger');
    }
  }

  // Utility methods
  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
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
  new CategoriesManager();
});