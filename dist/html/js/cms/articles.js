// Articles Management

// DOM elements
const createArticleBtn = document.querySelector('[data-target="#createArticleModal"]');
const saveArticleBtn = document.getElementById('saveArticleBtn');
const articleTableBody = document.getElementById('articleTableBody');
const articleTitle = document.getElementById('articleTitle');
const articleContent = document.getElementById('articleContent');
const articleCategory = document.getElementById('articleCategory');
const articleTags = document.getElementById('articleTags');
const articleStatus = document.getElementById('articleStatus');
const articleCover = document.getElementById('articleCover');
const cropImageBtn = document.getElementById('cropImageBtn');
const applyCropBtn = document.getElementById('applyCropBtn');
const cropImage = document.getElementById('cropImage');
const coverPreview = document.getElementById('coverPreview');
const coverPreviewImg = document.getElementById('coverPreviewImg');
const removeCoverBtn = document.getElementById('removeCoverBtn');
const categoryFilter = document.getElementById('categoryFilter');
const tagFilter = document.getElementById('tagFilter');
const statusFilter = document.getElementById('statusFilter');
const clearFiltersBtn = document.getElementById('clearFilters');
const selectAllCheckbox = document.getElementById('selectAll');
const bulkActions = document.getElementById('bulkActions');
const bulkDeleteBtn = document.getElementById('bulkDelete');

// Variables
let cropper = null;
let articles = JSON.parse(localStorage.getItem('articles')) || [];
let categories = JSON.parse(localStorage.getItem('categories')) || [];
let tags = JSON.parse(localStorage.getItem('tags')) || [];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
  // Load initial data
  loadArticles();
  loadCategories();
  loadTags();
  
  // Initialize Summernote
  if (typeof $ !== 'undefined' && $.fn.summernote) {
    $('#articleContent').summernote({
      height: 300,
      toolbar: [
        ['style', ['style']],
        ['font', ['bold', 'italic', 'underline', 'clear']],
        ['fontname', ['fontname']],
        ['color', ['color']],
        ['para', ['ul', 'ol', 'paragraph']],
        ['table', ['table']],
        ['insert', ['link', 'picture', 'video']],
        ['view', ['fullscreen', 'codeview', 'help']]
      ]
    });
  }
  
  // Event listeners
  saveArticleBtn.addEventListener('click', saveArticle);
  articleCover.addEventListener('change', handleCoverImageChange);
  cropImageBtn.addEventListener('click', openCropModal);
  applyCropBtn.addEventListener('click', applyCrop);
  removeCoverBtn.addEventListener('click', removeCoverImage);
  categoryFilter.addEventListener('change', filterArticles);
  tagFilter.addEventListener('change', filterArticles);
  statusFilter.addEventListener('change', filterArticles);
  clearFiltersBtn.addEventListener('click', clearFilters);
  selectAllCheckbox.addEventListener('change', selectAllArticles);
  bulkDeleteBtn.addEventListener('click', bulkDeleteArticles);
});

// Load articles
function loadArticles() {
  articleTableBody.innerHTML = '';
  
  if (articles.length === 0) {
    articleTableBody.innerHTML = '<tr><td colspan="8" class="text-center">No articles found</td></tr>';
    return;
  }
  
  articles.forEach(article => {
    const category = categories.find(c => c.id === article.category_id);
    const articleTagsList = tags.filter(t => article.tag_ids.includes(t.id)).map(t => t.name).join(', ');
    const row = document.createElement('tr');
    
    row.innerHTML = `
      <td><input type="checkbox" class="article-checkbox" value="${article.id}"></td>
      <td>${article.title}</td>
      <td>${category ? category.name : 'Uncategorized'}</td>
      <td>${articleTagsList}</td>
      <td>${article.author_id}</td>
      <td><span class="badge ${article.status === 'published' ? 'bg-success' : 'bg-warning'}">${article.status}</span></td>
      <td>${new Date(article.created_at).toLocaleDateString()}</td>
      <td>
        <button class="btn btn-sm btn-primary preview-btn" data-id="${article.id}"><i class="bi bi-eye"></i></button>
        <button class="btn btn-sm btn-warning edit-btn" data-id="${article.id}"><i class="bi bi-pencil"></i></button>
        <button class="btn btn-sm btn-danger delete-btn" data-id="${article.id}"><i class="bi bi-trash"></i></button>
      </td>
    `;
    
    articleTableBody.appendChild(row);
  });
  
  // Add event listeners to action buttons
  addActionButtonListeners();
}

// Load categories
function loadCategories() {
  articleCategory.innerHTML = '';
  categoryFilter.innerHTML = '<option value="">All Categories</option>';
  
  categories.forEach(category => {
    const option1 = document.createElement('option');
    option1.value = category.id;
    option1.textContent = category.name;
    articleCategory.appendChild(option1);
    
    const option2 = document.createElement('option');
    option2.value = category.id;
    option2.textContent = category.name;
    categoryFilter.appendChild(option2);
  });
}

// Load tags
function loadTags() {
  articleTags.innerHTML = '';
  tagFilter.innerHTML = '<option value="">All Tags</option>';
  
  tags.forEach(tag => {
    const option1 = document.createElement('option');
    option1.value = tag.id;
    option1.textContent = tag.name;
    articleTags.appendChild(option1);
    
    const option2 = document.createElement('option');
    option2.value = tag.id;
    option2.textContent = tag.name;
    tagFilter.appendChild(option2);
  });
}

// Save article
function saveArticle() {
  const articleData = {
    id: Date.now(),
    title: articleTitle.value,
    content: $('#articleContent').summernote('code'),
    category_id: parseInt(articleCategory.value),
    tag_ids: Array.from(articleTags.selectedOptions).map(option => parseInt(option.value)),
    status: articleStatus.value,
    cover: coverPreviewImg.src || '',
    author_id: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
  
  articles.push(articleData);
  localStorage.setItem('articles', JSON.stringify(articles));
  
  // Close modal
  const modal = bootstrap.Modal.getInstance(document.getElementById('createArticleModal'));
  modal.hide();
  
  // Reset form
  document.getElementById('createArticleForm').reset();
  $('#articleContent').summernote('reset');
  coverPreview.style.display = 'none';
  
  // Reload articles
  loadArticles();
  
  // Show success message
  showAlert('Article saved successfully', 'success');
}

// Handle cover image change
function handleCoverImageChange(e) {
  const file = e.target.files[0];
  if (!file) return;
  
  const reader = new FileReader();
  reader.onload = function(event) {
    cropImage.src = event.target.result;
  };
  reader.readAsDataURL(file);
}

// Open crop modal
function openCropModal() {
  if (!cropImage.src) {
    showAlert('Please select an image first', 'warning');
    return;
  }
  
  // Initialize cropper
  if (cropper) {
    cropper.destroy();
  }
  
  cropper = new Cropper(cropImage, {
    aspectRatio: 16 / 9,
    viewMode: 1,
    autoCropArea: 1
  });
}

// Apply crop
function applyCrop() {
  if (!cropper) return;
  
  const canvas = cropper.getCroppedCanvas({
    width: 800,
    height: 450
  });
  
  coverPreviewImg.src = canvas.toDataURL('image/jpeg');
  coverPreview.style.display = 'block';
  
  // Close crop modal
  const modal = bootstrap.Modal.getInstance(document.getElementById('cropImageModal'));
  modal.hide();
  
  // Destroy cropper
  cropper.destroy();
  cropper = null;
}

// Remove cover image
function removeCoverImage() {
  coverPreview.style.display = 'none';
  coverPreviewImg.src = '';
  articleCover.value = '';
}

// Filter articles
function filterArticles() {
  const categoryId = categoryFilter.value;
  const tagId = tagFilter.value;
  const status = statusFilter.value;
  
  let filteredArticles = articles;
  
  if (categoryId) {
    filteredArticles = filteredArticles.filter(article => article.category_id === parseInt(categoryId));
  }
  
  if (tagId) {
    filteredArticles = filteredArticles.filter(article => article.tag_ids.includes(parseInt(tagId)));
  }
  
  if (status) {
    filteredArticles = filteredArticles.filter(article => article.status === status);
  }
  
  // Render filtered articles
  articleTableBody.innerHTML = '';
  
  if (filteredArticles.length === 0) {
    articleTableBody.innerHTML = '<tr><td colspan="8" class="text-center">No articles found</td></tr>';
    return;
  }
  
  filteredArticles.forEach(article => {
    const category = categories.find(c => c.id === article.category_id);
    const articleTagsList = tags.filter(t => article.tag_ids.includes(t.id)).map(t => t.name).join(', ');
    const row = document.createElement('tr');
    
    row.innerHTML = `
      <td><input type="checkbox" class="article-checkbox" value="${article.id}"></td>
      <td>${article.title}</td>
      <td>${category ? category.name : 'Uncategorized'}</td>
      <td>${articleTagsList}</td>
      <td>${article.author_id}</td>
      <td><span class="badge ${article.status === 'published' ? 'bg-success' : 'bg-warning'}">${article.status}</span></td>
      <td>${new Date(article.created_at).toLocaleDateString()}</td>
      <td>
        <button class="btn btn-sm btn-primary preview-btn" data-id="${article.id}"><i class="bi bi-eye"></i></button>
        <button class="btn btn-sm btn-warning edit-btn" data-id="${article.id}"><i class="bi bi-pencil"></i></button>
        <button class="btn btn-sm btn-danger delete-btn" data-id="${article.id}"><i class="bi bi-trash"></i></button>
      </td>
    `;
    
    articleTableBody.appendChild(row);
  });
  
  // Add event listeners to action buttons
  addActionButtonListeners();
}

// Clear filters
function clearFilters() {
  categoryFilter.value = '';
  tagFilter.value = '';
  statusFilter.value = '';
  loadArticles();
}

// Select all articles
function selectAllArticles(e) {
  const checkboxes = document.querySelectorAll('.article-checkbox');
  checkboxes.forEach(checkbox => checkbox.checked = e.target.checked);
  
  // Show/hide bulk actions
  bulkActions.style.display = e.target.checked && checkboxes.length > 0 ? 'block' : 'none';
}

// Bulk delete articles
function bulkDeleteArticles() {
  const selectedIds = Array.from(document.querySelectorAll('.article-checkbox:checked')).map(checkbox => parseInt(checkbox.value));
  
  if (selectedIds.length === 0) {
    showAlert('Please select at least one article to delete', 'warning');
    return;
  }
  
  if (!confirm(`Are you sure you want to delete ${selectedIds.length} articles?`)) {
    return;
  }
  
  articles = articles.filter(article => !selectedIds.includes(article.id));
  localStorage.setItem('articles', JSON.stringify(articles));
  
  // Hide bulk actions
  bulkActions.style.display = 'none';
  selectAllCheckbox.checked = false;
  
  // Reload articles
  loadArticles();
  
  // Show success message
  showAlert(`${selectedIds.length} articles deleted successfully`, 'success');
}

// Add action button listeners
function addActionButtonListeners() {
  // Preview button listeners
  document.querySelectorAll('.preview-btn').forEach(button => {
    button.addEventListener('click', () => previewArticle(button.dataset.id));
  });
  
  // Edit button listeners
  document.querySelectorAll('.edit-btn').forEach(button => {
    button.addEventListener('click', () => editArticle(button.dataset.id));
  });
  
  // Delete button listeners
  document.querySelectorAll('.delete-btn').forEach(button => {
    button.addEventListener('click', () => deleteArticle(button.dataset.id));
  });
  
  // Article checkbox listeners
  document.querySelectorAll('.article-checkbox').forEach(checkbox => {
    checkbox.addEventListener('change', updateBulkActions);
  });
}

// Update bulk actions visibility
function updateBulkActions() {
  const selectedCount = document.querySelectorAll('.article-checkbox:checked').length;
  bulkActions.style.display = selectedCount > 0 ? 'block' : 'none';
  selectAllCheckbox.checked = selectedCount === document.querySelectorAll('.article-checkbox').length;
}

// Preview article
function previewArticle(id) {
  const article = articles.find(a => a.id === parseInt(id));
  if (!article) return;
  
  const category = categories.find(c => c.id === article.category_id);
  
  document.getElementById('previewTitle').textContent = article.title;
  
  if (article.cover) {
    document.getElementById('previewCover').style.display = 'block';
    document.getElementById('previewCoverImg').src = article.cover;
  } else {
    document.getElementById('previewCover').style.display = 'none';
  }
  
  document.getElementById('previewContent').innerHTML = article.content;
  
  // Open preview modal
  const modal = new bootstrap.Modal(document.getElementById('previewArticleModal'));
  modal.show();
}

// Edit article
function editArticle(id) {
  // TODO: Implement edit article functionality
  showAlert('Edit functionality coming soon', 'info');
}

// Delete article
function deleteArticle(id) {
  if (!confirm('Are you sure you want to delete this article?')) return;
  
  articles = articles.filter(article => article.id !== parseInt(id));
  localStorage.setItem('articles', JSON.stringify(articles));
  
  // Reload articles
  loadArticles();
  
  // Show success message
  showAlert('Article deleted successfully', 'success');
}

// Show alert
function showAlert(message, type) {
  const alertDiv = document.createElement('div');
  alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed top-0 end-0 m-3 z-3`;
  alertDiv.innerHTML = `
    ${message}
    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
  `;
  
  document.body.appendChild(alertDiv);
  
  // Auto close after 3 seconds
  setTimeout(() => {
    alertDiv.remove();
  }, 3000);
}

// Initialize sample data if none exists
if (articles.length === 0) {
  articles = [
    {
      id: 1,
      title: 'Welcome to AdminLTE CMS',
      content: '<p>This is the first article in our CMS system.</p><p>You can edit this article or create new ones.</p>',
      category_id: 1,
      tag_ids: [1, 2],
      status: 'published',
      cover: '',
      author_id: 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    },
    {
      id: 2,
      title: 'Getting Started with CMS',
      content: '<p>Learn how to use the CMS system to manage your content.</p>',
      category_id: 2,
      tag_ids: [2, 3],
      status: 'draft',
      cover: '',
      author_id: 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
  ];
  localStorage.setItem('articles', JSON.stringify(articles));
}

if (categories.length === 0) {
  categories = [
    {
      id: 1,
      name: 'News',
      parent_id: null
    },
    {
      id: 2,
      name: 'Tutorials',
      parent_id: null
    },
    {
      id: 3,
      name: 'JavaScript',
      parent_id: 2
    },
    {
      id: 4,
      name: 'CSS',
      parent_id: 2
    }
  ];
  localStorage.setItem('categories', JSON.stringify(categories));
}

if (tags.length === 0) {
  tags = [
    {
      id: 1,
      name: 'AdminLTE'
    },
    {
      id: 2,
      name: 'CMS'
    },
    {
      id: 3,
      name: 'JavaScript'
    },
    {
      id: 4,
      name: 'Tutorial'
    }
  ];
  localStorage.setItem('tags', JSON.stringify(tags));
}