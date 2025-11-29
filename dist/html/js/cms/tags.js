// Tags Management

// DOM elements
const createTagBtn = document.querySelector('[data-target="#createTagModal"]');
const saveTagBtn = document.getElementById('saveTagBtn');
const editTagBtn = document.getElementById('editTagBtn');
const tagTableBody = document.getElementById('tagTableBody');
const tagName = document.getElementById('tagName');
const tagDescription = document.getElementById('tagDescription');

// Variables
let tags = JSON.parse(localStorage.getItem('tags')) || [];
let editingTagId = null;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
  // Load initial data
  loadTags();
  
  // Event listeners
  saveTagBtn.addEventListener('click', saveTag);
  editTagBtn.addEventListener('click', updateTag);
});

// Load tags
function loadTags() {
  tagTableBody.innerHTML = '';
  
  if (tags.length === 0) {
    tagTableBody.innerHTML = '<tr><td colspan="4" class="text-center">No tags found</td></tr>';
    return;
  }
  
  tags.forEach(tag => {
    const row = document.createElement('tr');
    
    row.innerHTML = `
      <td>${tag.name}</td>
      <td>${tag.description || '-'}</td>
      <td>${getTagArticleCount(tag.id)}</td>
      <td>
        <button class="btn btn-sm btn-primary edit-tag-btn" data-id="${tag.id}"><i class="bi bi-pencil"></i></button>
        <button class="btn btn-sm btn-danger delete-tag-btn" data-id="${tag.id}"><i class="bi bi-trash"></i></button>
      </td>
    `;
    
    tagTableBody.appendChild(row);
  });
  
  // Add event listeners to action buttons
  addActionButtonListeners();
}

// Add action button listeners
function addActionButtonListeners() {
  // Edit button listeners
  document.querySelectorAll('.edit-tag-btn').forEach(button => {
    button.addEventListener('click', () => editTag(button.dataset.id));
  });
  
  // Delete button listeners
  document.querySelectorAll('.delete-tag-btn').forEach(button => {
    button.addEventListener('click', () => deleteTag(button.dataset.id));
  });
}

// Save tag
function saveTag() {
  const tagData = {
    id: Date.now(),
    name: tagName.value,
    description: tagDescription.value
  };
  
  tags.push(tagData);
  localStorage.setItem('tags', JSON.stringify(tags));
  
  // Close modal
  const modal = bootstrap.Modal.getInstance(document.getElementById('createTagModal'));
  modal.hide();
  
  // Reset form
  document.getElementById('createTagForm').reset();
  
  // Reload tags
  loadTags();
  
  // Show success message
  showAlert('Tag saved successfully', 'success');
}

// Edit tag
function editTag(id) {
  const tag = tags.find(t => t.id === parseInt(id));
  if (!tag) return;
  
  editingTagId = id;
  tagName.value = tag.name;
  tagDescription.value = tag.description || '';
  
  // Show edit modal
  const modal = new bootstrap.Modal(document.getElementById('editTagModal'));
  modal.show();
}

// Update tag
function updateTag() {
  if (!editingTagId) return;
  
  const tagIndex = tags.findIndex(t => t.id === parseInt(editingTagId));
  if (tagIndex === -1) return;
  
  tags[tagIndex] = {
    ...tags[tagIndex],
    name: tagName.value,
    description: tagDescription.value
  };
  
  localStorage.setItem('tags', JSON.stringify(tags));
  
  // Close modal
  const modal = bootstrap.Modal.getInstance(document.getElementById('editTagModal'));
  modal.hide();
  
  // Reset form
  document.getElementById('editTagForm').reset();
  editingTagId = null;
  
  // Reload tags
  loadTags();
  
  // Show success message
  showAlert('Tag updated successfully', 'success');
}

// Delete tag
function deleteTag(id) {
  // Check if tag is used in any articles
  const articles = JSON.parse(localStorage.getItem('articles')) || [];
  const isUsed = articles.some(article => article.tag_ids.includes(parseInt(id)));
  if (isUsed) {
    showAlert('Cannot delete tag that is used in articles. Please remove it from articles first.', 'warning');
    return;
  }
  
  if (!confirm('Are you sure you want to delete this tag?')) return;
  
  tags = tags.filter(tag => tag.id !== parseInt(id));
  localStorage.setItem('tags', JSON.stringify(tags));
  
  // Reload tags
  loadTags();
  
  // Show success message
  showAlert('Tag deleted successfully', 'success');
}

// Get tag article count
function getTagArticleCount(tagId) {
  const articles = JSON.parse(localStorage.getItem('articles')) || [];
  return articles.filter(article => article.tag_ids.includes(tagId)).length;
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
if (tags.length === 0) {
  tags = [
    {
      id: 1,
      name: 'AdminLTE',
      description: 'AdminLTE template related content'
    },
    {
      id: 2,
      name: 'CMS',
      description: 'Content Management System'
    },
    {
      id: 3,
      name: 'JavaScript',
      description: 'JavaScript programming language'
    },
    {
      id: 4,
      name: 'Tutorial',
      description: 'Step-by-step guides'
    }
  ];
  localStorage.setItem('tags', JSON.stringify(tags));
  loadTags();
}