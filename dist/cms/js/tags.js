// Tags Management JavaScript

class TagsManager {
  constructor() {
    this.dataManager = window.cmsDataManager;
    this.init();
  }

  init() {
    this.bindEvents();
    this.loadTags();
  }

  bindEvents() {
    // Create tag form
    document.getElementById('tag-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      this.createTag();
    });

    // Edit tag modal events
    document.getElementById('save-tag')?.addEventListener('click', () => {
      this.saveTagEdit();
    });

    // Tag actions
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('edit-tag') || e.target.closest('.edit-tag')) {
        const tagId = e.target.dataset.id || e.target.closest('.edit-tag').dataset.id;
        this.editTag(tagId);
      } else if (e.target.classList.contains('delete-tag') || e.target.closest('.delete-tag')) {
        const tagId = e.target.dataset.id || e.target.closest('.delete-tag').dataset.id;
        this.deleteTag(tagId);
      }
    });
  }

  loadTags() {
    try {
      const tags = this.dataManager.getTagWithArticleCount();
      this.renderTagsTable(tags);
    } catch (error) {
      console.error('加载标签失败:', error);
      this.showAlert('加载标签失败: ' + error.message, 'danger');
    }
  }

  renderTagsTable(tags) {
    const tbody = document.getElementById('tags-table-body');
    if (!tbody) return;

    if (tags.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="5" class="text-center text-muted">
            <i class="bi bi-tags"></i> 暂无标签
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = tags.map(tag => `
      <tr>
        <td>${tag.id}</td>
        <td>
          <span class="tag-item">
            ${this.escapeHtml(tag.name)}
            <span class="badge">${tag.article_count}</span>
          </span>
        </td>
        <td>
          <span class="badge bg-primary">${tag.article_count} 篇文章</span>
        </td>
        <td>
          <small class="text-muted">${this.formatDate(tag.created_at || new Date().toISOString())}</small>
        </td>
        <td>
          <div class="btn-group btn-group-sm" role="group">
            <button type="button" class="btn btn-outline-primary edit-tag" data-id="${tag.id}" title="编辑">
              <i class="bi bi-pencil"></i>
            </button>
            <button type="button" class="btn btn-outline-danger delete-tag" data-id="${tag.id}" title="删除">
              <i class="bi bi-trash"></i>
            </button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  createTag() {
    try {
      const name = document.getElementById('tag-name').value.trim();

      if (!name) {
        this.showAlert('请输入标签名称', 'warning');
        return;
      }

      const tagData = { name: name };
      this.dataManager.createTag(tagData);
      this.showAlert('标签创建成功！', 'success');
      
      // Reset form
      document.getElementById('tag-form').reset();
      
      // Reload tags
      this.loadTags();
    } catch (error) {
      console.error('创建标签失败:', error);
      this.showAlert('创建标签失败: ' + error.message, 'danger');
    }
  }

  editTag(id) {
    try {
      const tag = this.dataManager.getTag(id);
      if (!tag) {
        throw new Error('标签不存在');
      }

      // Fill edit form
      document.getElementById('edit-tag-id').value = tag.id;
      document.getElementById('edit-tag-name').value = tag.name;

      // Show modal
      const modal = new bootstrap.Modal(document.getElementById('editTagModal'));
      modal.show();
    } catch (error) {
      console.error('编辑标签失败:', error);
      this.showAlert('编辑标签失败: ' + error.message, 'danger');
    }
  }

  saveTagEdit() {
    try {
      const id = document.getElementById('edit-tag-id').value;
      const name = document.getElementById('edit-tag-name').value.trim();

      if (!name) {
        this.showAlert('请输入标签名称', 'warning');
        return;
      }

      const tagData = { name: name };
      this.dataManager.updateTag(id, tagData);
      this.showAlert('标签更新成功！', 'success');
      
      // Hide modal
      bootstrap.Modal.getInstance(document.getElementById('editTagModal')).hide();
      
      // Reload tags
      this.loadTags();
    } catch (error) {
      console.error('更新标签失败:', error);
      this.showAlert('更新标签失败: ' + error.message, 'danger');
    }
  }

  deleteTag(id) {
    try {
      const tag = this.dataManager.getTag(id);
      if (!tag) {
        throw new Error('标签不存在');
      }

      if (confirm(`确定要删除标签 "${tag.name}" 吗？`)) {
        this.dataManager.deleteTag(id);
        this.showAlert('标签删除成功！', 'success');
        this.loadTags();
      }
    } catch (error) {
      console.error('删除标签失败:', error);
      this.showAlert('删除标签失败: ' + error.message, 'danger');
    }
  }

  // Utility methods
  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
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
  new TagsManager();
});