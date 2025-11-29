// Categories Management

// DOM elements
const createCategoryBtn = document.querySelector('[data-target="#createCategoryModal"]');
const saveCategoryBtn = document.getElementById('saveCategoryBtn');
const editCategoryBtn = document.getElementById('editCategoryBtn');
const categoryTree = document.getElementById('categoryTree');
const categoryName = document.getElementById('categoryName');
const parentCategory = document.getElementById('parentCategory');

// Variables
let categories = JSON.parse(localStorage.getItem('categories')) || [];
let editingCategoryId = null;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
  // Load initial data
  loadCategories();
  
  // Event listeners
  saveCategoryBtn.addEventListener('click', saveCategory);
  editCategoryBtn.addEventListener('click', updateCategory);
});

// Load categories
function loadCategories() {
  categoryTree.innerHTML = '';
  
  if (categories.length === 0) {
    categoryTree.innerHTML = '<li class="list-group-item">No categories found</li>';
    return;
  }
  
  // Build category tree
  const rootCategories = categories.filter(category => category.parent_id === null);
  
  rootCategories.forEach(category => {
    const categoryElement = createCategoryElement(category);
    categoryTree.appendChild(categoryElement);
  });
  
  // Load parent categories for dropdown
  loadParentCategories();
}

// Create category element
function createCategoryElement(category) {
  const li = document.createElement('li');
  li.className = 'list-group-item d-flex justify-content-between align-items-center';
  
  const categoryInfo = document.createElement('div');
  categoryInfo.innerHTML = `
    <span class="category-name">${category.name}</span>
    <span class="badge bg-secondary ms-2">${getCategoryCount(category.id)} articles</span>
  `;
  
  const categoryActions = document.createElement('div');
  categoryActions.innerHTML = `
    <button class="btn btn-sm btn-primary edit-category-btn" data-id="${category.id}"><i class="bi bi-pencil"></i></button>
    <button class="btn btn-sm btn-danger delete-category-btn" data-id="${category.id}"><i class="bi bi-trash"></i></button>
  `;
  
  li.appendChild(categoryInfo);
  li.appendChild(categoryActions);
  
  // Add children if any
  const children = categories.filter(c => c.parent_id === category.id);
  if (children.length > 0) {
    const ul = document.createElement('ul');
    ul.className = 'list-group list-group-flush ms-4';
    
    children.forEach(child => {
      ul.appendChild(createCategoryElement(child));
    });
    
    li.appendChild(ul);
  }
  
  // Add event listeners
  li.querySelector('.edit-category-btn').addEventListener('click', () => editCategory(category.id));
  li.querySelector('.delete-category-btn').addEventListener('click', () => deleteCategory(category.id));
  
  return li;
}

// Load parent categories for dropdown
function loadParentCategories() {
  parentCategory.innerHTML = '<option value="">None (Root Category)</option>';
  
  categories.forEach(category => {
    const option = document.createElement('option');
    option.value = category.id;
    option.textContent = category.name;
    parentCategory.appendChild(option);
  });
}

// Save category
function saveCategory() {
  const categoryData = {
    id: Date.now(),
    name: categoryName.value,
    parent_id: parentCategory.value ? parseInt(parentCategory.value) : null
  };
  
  categories.push(categoryData);
  localStorage.setItem('categories', JSON.stringify(categories));
  
  // Close modal
  const modal = bootstrap.Modal.getInstance(document.getElementById('createCategoryModal'));
  modal.hide();
  
  // Reset form
  document.getElementById('createCategoryForm').reset();
  
  // Reload categories
  loadCategories();
  
  // Show success message
  showAlert('Category saved successfully', 'success');
}

// Edit category
function editCategory(id) {
  const category = categories.find(c => c.id === parseInt(id));
  if (!category) return;
  
  editingCategoryId = id;
  categoryName.value = category.name;
  parentCategory.value = category.parent_id || '';
  
  // Show edit modal
  const modal = new bootstrap.Modal(document.getElementById('editCategoryModal'));
  modal.show();
}

// Update category
function updateCategory() {
  if (!editingCategoryId) return;
  
  const categoryIndex = categories.findIndex(c => c.id === parseInt(editingCategoryId));
  if (categoryIndex === -1) return;
  
  categories[categoryIndex] = {
    ...categories[categoryIndex],
    name: categoryName.value,
    parent_id: parentCategory.value ? parseInt(parentCategory.value) : null
  };
  
  localStorage.setItem('categories', JSON.stringify(categories));
  
  // Close modal
  const modal = bootstrap.Modal.getInstance(document.getElementById('editCategoryModal'));
  modal.hide();
  
  // Reset form
  document.getElementById('editCategoryForm').reset();
  editingCategoryId = null;
  
  // Reload categories
  loadCategories();
  
  // Show success message
  showAlert('Category updated successfully', 'success');
}

// Delete category
function deleteCategory(id) {
  // Check if category has children
  const hasChildren = categories.some(category => category.parent_id === parseInt(id));
  if (hasChildren) {
    showAlert('Cannot delete category with children. Please delete children first.', 'warning');
    return;
  }
  
  // Check if category has articles
  const articles = JSON.parse(localStorage.getItem('articles')) || [];
  const hasArticles = articles.some(article => article.category_id === parseInt(id));
  if (hasArticles) {
    showAlert('Cannot delete category with articles. Please move articles to another category first.', 'warning');
    return;
  }
  
  if (!confirm('Are you sure you want to delete this category?')) return;
  
  categories = categories.filter(category => category.id !== parseInt(id));
  localStorage.setItem('categories', JSON.stringify(categories));
  
  // Reload categories
  loadCategories();
  
  // Show success message
  showAlert('Category deleted successfully', 'success');
}

// Get category article count
function getCategoryCount(categoryId) {
  const articles = JSON.parse(localStorage.getItem('articles')) || [];
  let count = articles.filter(article => article.category_id === categoryId).length;
  
  // Add count from children
  const children = categories.filter(category => category.parent_id === categoryId);
  children.forEach(child => {
    count += getCategoryCount(child.id);
  });
  
  return count;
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
  loadCategories();
}