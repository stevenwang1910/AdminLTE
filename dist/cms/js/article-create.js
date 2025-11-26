// Article Creation/Editing JavaScript

class ArticleEditor {
  constructor() {
    this.dataManager = window.cmsDataManager;
    this.currentArticleId = null;
    this.editor = null;
    this.init();
  }

  init() {
    this.bindEvents();
    this.loadCategories();
    this.loadTags();
    this.checkForEdit();
    this.initSummernote();
  }

  bindEvents() {
    // Form submission
    document.getElementById('article-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      this.saveArticle();
    });

    // Cover image upload
    document.getElementById('cover-image')?.addEventListener('change', (e) => {
      this.handleCoverImageUpload(e.target.files[0]);
    });

    // Tag selection
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('tag-item')) {
        e.target.classList.toggle('selected');
        this.updateSelectedTags();
      }
    });

    // Save as draft
    document.getElementById('save-draft')?.addEventListener('click', () => {
      this.saveArticle('draft');
    });

    // Preview
    document.getElementById('preview-article')?.addEventListener('click', () => {
      this.previewArticle();
    });
  }

  initSummernote() {
    if (typeof $.fn.summernote === 'undefined') {
      console.warn('Summernote not loaded, using basic textarea');
      return;
    }

    this.editor = $('#content').summernote({
      height: 400,
      minHeight: 300,
      maxHeight: 600,
      focus: true,
      lang: 'zh-CN',
      toolbar: [
        ['style', ['style']],
        ['font', ['bold', 'italic', 'underline', 'clear']],
        ['fontname', ['fontname']],
        ['fontsize', ['fontsize']],
        ['color', ['color']],
        ['para', ['ul', 'ol', 'paragraph']],
        ['table', ['table']],
        ['insert', ['link', 'picture', 'video']],
        ['view', ['fullscreen', 'codeview', 'help']]
      ],
      fontNames: ['Arial', 'Arial Black', 'Comic Sans MS', 'Courier New', 'Helvetica Neue', 'Helvetica', 'Impact', 'Lucida Grande', 'Tahoma', 'Times New Roman', 'Verdana'],
      fontSizes: ['8', '9', '10', '11', '12', '14', '18', '24', '36', '48', '64', '82', '150'],
      callbacks: {
        onImageUpload: (files) => {
          this.handleImageUpload(files);
        },
        onChange: (contents) => {
          // Auto-save functionality can be added here
        }
      }
    });
  }

  loadCategories() {
    try {
      const categories = this.dataManager.getCategories();
      const categorySelect = document.getElementById('category');
      if (!categorySelect) return;

      categorySelect.innerHTML = '<option value="">请选择分类</option>';
      categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category.id;
        option.textContent = category.name;
        categorySelect.appendChild(option);
      });
    } catch (error) {
      console.error('加载分类失败:', error);
      this.showAlert('加载分类失败: ' + error.message, 'danger');
    }
  }

  loadTags() {
    try {
      const tags = this.dataManager.getTags();
      const tagsContainer = document.getElementById('tags');
      if (!tagsContainer) return;

      tagsContainer.innerHTML = tags.map(tag => `
        <span class="tag-item badge bg-secondary me-2 mb-2 cursor-pointer" data-tag-id="${tag.id}">
          ${tag.name}
        </span>
      `).join('');
    } catch (error) {
      console.error('加载标签失败:', error);
      this.showAlert('加载标签失败: ' + error.message, 'danger');
    }
  }

  checkForEdit() {
    const urlParams = new URLSearchParams(window.location.search);
    const articleId = urlParams.get('id');
    
    if (articleId) {
      this.currentArticleId = parseInt(articleId);
      this.loadArticleForEdit();
    }
  }

  loadArticleForEdit() {
    try {
      const article = this.dataManager.getArticle(this.currentArticleId);
      if (!article) {
        throw new Error('文章不存在');
      }

      // Fill form fields
      document.getElementById('title').value = article.title;
      document.getElementById('category').value = article.category_id;
      document.getElementById('author').value = article.author_id;
      document.getElementById('status').value = article.status;

      // Set content
      if (this.editor) {
        this.editor.summernote('code', article.content);
      } else {
        document.getElementById('content').value = article.content;
      }

      // Set cover image
      if (article.cover) {
        this.displayCoverImage(article.cover);
      }

      // Select tags
      const articleTags = this.dataManager.getArticleTags(this.currentArticleId);
      articleTags.forEach(tag => {
        const tagElement = document.querySelector(`[data-tag-id="${tag.id}"]`);
        if (tagElement) {
          tagElement.classList.add('selected');
        }
      });
      this.updateSelectedTags();

      // Update page title and buttons
      document.title = '编辑文章 - AdminLTE v4';
      document.querySelector('.card-title').textContent = '编辑文章';
      
    } catch (error) {
      console.error('加载文章失败:', error);
      this.showAlert('加载文章失败: ' + error.message, 'danger');
    }
  }

  handleCoverImageUpload(file) {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      this.showAlert('请选择图片文件', 'warning');
      return;
    }

    if (file.size > 5 * 1024 * 1024) { // 5MB limit
      this.showAlert('图片文件大小不能超过5MB', 'warning');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      this.displayCoverImage(e.target.result);
    };
    reader.readAsDataURL(file);
  }

  displayCoverImage(imageData) {
    const coverPreview = document.getElementById('cover-preview');
    if (coverPreview) {
      coverPreview.innerHTML = `
        <div class="cover-image-container">
          <div class="cover-image-preview">
            <img src="${imageData}" alt="封面图片">
          </div>
          <input type="file" class="cover-image-upload" id="cover-image-replace" accept="image/*">
        </div>
      `;
      
      // Add event listener for replace
      document.getElementById('cover-image-replace')?.addEventListener('change', (e) => {
        this.handleCoverImageUpload(e.target.files[0]);
      });
    }
  }

  handleImageUpload(files) {
    Array.from(files).forEach(file => {
      if (file.size > 5 * 1024 * 1024) {
        this.showAlert('图片文件大小不能超过5MB', 'warning');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        if (this.editor) {
          this.editor.summernote('insertImage', e.target.result);
        }
      };
      reader.readAsDataURL(file);
    });
  }

  updateSelectedTags() {
    const selectedTags = document.querySelectorAll('.tag-item.selected');
    const selectedTagsDisplay = document.getElementById('selected-tags-display');
    
    if (selectedTagsDisplay) {
      if (selectedTags.length > 0) {
        selectedTagsDisplay.innerHTML = `
          <div class="mb-2">已选择标签:</div>
          ${Array.from(selectedTags).map(tag => 
            `<span class="badge bg-primary me-1">${tag.textContent.trim()}</span>`
          ).join('')}
        `;
      } else {
        selectedTagsDisplay.innerHTML = '<small class="text-muted">点击上方标签进行选择</small>';
      }
    }
  }

  getSelectedTagIds() {
    const selectedTags = document.querySelectorAll('.tag-item.selected');
    return Array.from(selectedTags).map(tag => parseInt(tag.dataset.tagId));
  }

  getCoverImageData() {
    const coverImg = document.querySelector('#cover-preview img');
    return coverImg ? coverImg.src : '';
  }

  validateForm() {
    const title = document.getElementById('title').value.trim();
    const categoryId = document.getElementById('category').value;
    const authorId = document.getElementById('author').value;
    
    if (!title) {
      this.showAlert('请输入文章标题', 'warning');
      return false;
    }
    
    if (!categoryId) {
      this.showAlert('请选择文章分类', 'warning');
      return false;
    }
    
    if (!authorId) {
      this.showAlert('请选择文章作者', 'warning');
      return false;
    }
    
    const content = this.editor ? this.editor.summernote('code') : document.getElementById('article-content').value;
    if (!content || content.trim() === '' || content.trim() === '<p><br></p>') {
      this.showAlert('请输入文章内容', 'warning');
      return false;
    }
    
    return true;
  }

  saveArticle(status = null) {
    if (!this.validateForm()) {
      return;
    }

    try {
      const formData = {
        title: document.getElementById('title').value.trim(),
        content: this.editor ? this.editor.summernote('code') : document.getElementById('content').value,
        category_id: parseInt(document.getElementById('category').value),
        author_id: parseInt(document.getElementById('author').value),
        status: status || document.getElementById('status').value,
        cover: this.getCoverImageData(),
        tag_ids: this.getSelectedTagIds()
      };

      let result;
      if (this.currentArticleId) {
        result = this.dataManager.updateArticle(this.currentArticleId, formData);
        this.showAlert('文章更新成功！', 'success');
      } else {
        result = this.dataManager.createArticle(formData);
        this.showAlert('文章创建成功！', 'success');
        
        // Redirect to edit mode
        setTimeout(() => {
          window.location.href = `article-create.html?id=${result.id}`;
        }, 1500);
      }

    } catch (error) {
      console.error('保存文章失败:', error);
      this.showAlert('保存文章失败: ' + error.message, 'danger');
    }
  }

  previewArticle() {
    if (!this.validateForm()) {
      return;
    }

    const article = {
      title: document.getElementById('title').value.trim(),
      content: this.editor ? this.editor.summernote('code') : document.getElementById('content').value,
      category_name: document.getElementById('category').selectedOptions[0]?.text || '未知分类',
      author_name: document.getElementById('author').selectedOptions[0]?.text || '未知作者',
      tags: this.getSelectedTagIds().map(id => {
        const tagElement = document.querySelector(`[data-tag-id="${id}"]`);
        return tagElement ? { name: tagElement.textContent.trim() } : null;
      }).filter(Boolean),
      cover: this.getCoverImageData(),
      created_at: new Date().toISOString()
    };

    this.showArticlePreview(article);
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
  new ArticleEditor();
});