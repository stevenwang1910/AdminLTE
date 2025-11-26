// CMS Data Management Module
// Handles all local JSON data storage and retrieval

class CMSDataManager {
  constructor() {
    this.dataKeys = {
      articles: 'cms_articles',
      categories: 'cms_categories',
      tags: 'cms_tags',
      articleTags: 'cms_article_tags',
      users: 'cms_users'
    };
    this.initDefaultData();
  }

  // Initialize default data if not exists
  initDefaultData() {
    // Initialize users
    if (!localStorage.getItem(this.dataKeys.users)) {
      const defaultUsers = [
        { id: 1, name: '管理员', email: 'admin@example.com', role: 'admin' },
        { id: 2, name: '编辑', email: 'editor@example.com', role: 'editor' }
      ];
      localStorage.setItem(this.dataKeys.users, JSON.stringify(defaultUsers));
    }

    // Initialize categories
    if (!localStorage.getItem(this.dataKeys.categories)) {
      const defaultCategories = [
        { id: 1, name: '技术文章', parent_id: null },
        { id: 2, name: '前端开发', parent_id: 1 },
        { id: 3, name: '后端开发', parent_id: 1 },
        { id: 4, name: '数据库', parent_id: 1 },
        { id: 5, name: '生活随笔', parent_id: null }
      ];
      localStorage.setItem(this.dataKeys.categories, JSON.stringify(defaultCategories));
    }

    // Initialize tags
    if (!localStorage.getItem(this.dataKeys.tags)) {
      const defaultTags = [
        { id: 1, name: 'JavaScript' },
        { id: 2, name: 'Python' },
        { id: 3, name: 'React' },
        { id: 4, name: 'Vue.js' },
        { id: 5, name: 'Node.js' },
        { id: 6, name: 'MySQL' },
        { id: 7, name: 'MongoDB' },
        { id: 8, name: 'Docker' }
      ];
      localStorage.setItem(this.dataKeys.tags, JSON.stringify(defaultTags));
    }

    // Initialize articles
    if (!localStorage.getItem(this.dataKeys.articles)) {
      const defaultArticles = [
        {
          id: 1,
          title: '欢迎使用CMS内容管理系统',
          content: '<p>这是一个基于AdminLTE的CMS内容管理系统演示文章。</p><p>系统支持文章创建、编辑、分类管理、标签管理等功能。</p>',
          category_id: 1,
          status: 'published',
          cover: '',
          author_id: 1,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        },
        {
          id: 2,
          title: '前端开发最佳实践',
          content: '<p>本文介绍前端开发中的一些最佳实践和技巧。</p><p>包括代码组织、性能优化、用户体验等方面。</p>',
          category_id: 2,
          status: 'draft',
          cover: '',
          author_id: 1,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }
      ];
      localStorage.setItem(this.dataKeys.articles, JSON.stringify(defaultArticles));
    }

    // Initialize article-tag relationships
    if (!localStorage.getItem(this.dataKeys.articleTags)) {
      const defaultArticleTags = [
        { article_id: 1, tag_id: 1 },
        { article_id: 1, tag_id: 3 },
        { article_id: 2, tag_id: 1 },
        { article_id: 2, tag_id: 4 }
      ];
      localStorage.setItem(this.dataKeys.articleTags, JSON.stringify(defaultArticleTags));
    }
  }

  // Generate unique ID
  generateId() {
    return Date.now() + Math.floor(Math.random() * 1000);
  }

  // Articles Management
  getArticles(filters = {}) {
    let articles = JSON.parse(localStorage.getItem(this.dataKeys.articles) || '[]');
    
    // Apply filters
    if (filters.category_id) {
      articles = articles.filter(article => article.category_id === parseInt(filters.category_id));
    }
    
    if (filters.status) {
      articles = articles.filter(article => article.status === filters.status);
    }
    
    if (filters.author_id) {
      articles = articles.filter(article => article.author_id === parseInt(filters.author_id));
    }
    
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      articles = articles.filter(article => 
        article.title.toLowerCase().includes(searchTerm) ||
        article.content.toLowerCase().includes(searchTerm)
      );
    }
    
    // Add related data
    articles = articles.map(article => {
      const category = this.getCategory(article.category_id);
      const author = this.getUser(article.author_id);
      const tags = this.getArticleTags(article.id);
      
      return {
        ...article,
        category_name: category ? category.name : '未知分类',
        author_name: author ? author.name : '未知作者',
        tags: tags
      };
    });
    
    return articles;
  }

  getArticle(id) {
    const articles = this.getArticles();
    return articles.find(article => article.id === parseInt(id));
  }

  createArticle(articleData) {
    const articles = JSON.parse(localStorage.getItem(this.dataKeys.articles) || '[]');
    const newArticle = {
      id: this.generateId(),
      ...articleData,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    
    articles.push(newArticle);
    localStorage.setItem(this.dataKeys.articles, JSON.stringify(articles));
    
    // Handle tags
    if (articleData.tag_ids && articleData.tag_ids.length > 0) {
      this.updateArticleTags(newArticle.id, articleData.tag_ids);
    }
    
    return newArticle;
  }

  updateArticle(id, articleData) {
    let articles = JSON.parse(localStorage.getItem(this.dataKeys.articles) || '[]');
    const index = articles.findIndex(article => article.id === parseInt(id));
    
    if (index === -1) {
      throw new Error('文章不存在');
    }
    
    articles[index] = {
      ...articles[index],
      ...articleData,
      updated_at: new Date().toISOString()
    };
    
    localStorage.setItem(this.dataKeys.articles, JSON.stringify(articles));
    
    // Handle tags
    if (articleData.tag_ids) {
      this.updateArticleTags(id, articleData.tag_ids);
    }
    
    return articles[index];
  }

  deleteArticle(id) {
    let articles = JSON.parse(localStorage.getItem(this.dataKeys.articles) || '[]');
    const filteredArticles = articles.filter(article => article.id !== parseInt(id));
    
    if (filteredArticles.length === articles.length) {
      throw new Error('文章不存在');
    }
    
    localStorage.setItem(this.dataKeys.articles, JSON.stringify(filteredArticles));
    
    // Clean up article tags
    this.deleteArticleTags(id);
    
    return true;
  }

  deleteArticles(ids) {
    let articles = JSON.parse(localStorage.getItem(this.dataKeys.articles) || '[]');
    const filteredArticles = articles.filter(article => !ids.includes(article.id));
    
    localStorage.setItem(this.dataKeys.articles, JSON.stringify(filteredArticles));
    
    // Clean up article tags
    ids.forEach(id => this.deleteArticleTags(id));
    
    return true;
  }

  // Categories Management
  getCategories() {
    return JSON.parse(localStorage.getItem(this.dataKeys.categories) || '[]');
  }

  getCategory(id) {
    const categories = this.getCategories();
    return categories.find(category => category.id === parseInt(id));
  }

  getCategoryTree() {
    const categories = this.getCategories();
    return this.buildCategoryTree(categories);
  }

  buildCategoryTree(categories, parentId = null) {
    return categories
      .filter(category => category.parent_id === parentId)
      .map(category => ({
        ...category,
        children: this.buildCategoryTree(categories, category.id)
      }));
  }

  createCategory(categoryData) {
    const categories = JSON.parse(localStorage.getItem(this.dataKeys.categories) || '[]');
    const newCategory = {
      id: this.generateId(),
      ...categoryData
    };
    
    categories.push(newCategory);
    localStorage.setItem(this.dataKeys.categories, JSON.stringify(categories));
    
    return newCategory;
  }

  updateCategory(id, categoryData) {
    let categories = JSON.parse(localStorage.getItem(this.dataKeys.categories) || '[]');
    const index = categories.findIndex(category => category.id === parseInt(id));
    
    if (index === -1) {
      throw new Error('分类不存在');
    }
    
    // Check for circular reference
    if (categoryData.parent_id && this.wouldCreateCircularReference(id, categoryData.parent_id, categories)) {
      throw new Error('不能将分类设置为自己的子分类');
    }
    
    categories[index] = {
      ...categories[index],
      ...categoryData
    };
    
    localStorage.setItem(this.dataKeys.categories, JSON.stringify(categories));
    
    return categories[index];
  }

  deleteCategory(id) {
    let categories = JSON.parse(localStorage.getItem(this.dataKeys.categories) || '[]');
    
    // Check if category has children
    const hasChildren = categories.some(category => category.parent_id === parseInt(id));
    if (hasChildren) {
      throw new Error('该分类下有子分类，无法删除');
    }
    
    // Check if category is used by articles
    const articles = this.getArticles();
    const hasArticles = articles.some(article => article.category_id === parseInt(id));
    if (hasArticles) {
      throw new Error('该分类下有文章，无法删除');
    }
    
    const filteredCategories = categories.filter(category => category.id !== parseInt(id));
    
    if (filteredCategories.length === categories.length) {
      throw new Error('分类不存在');
    }
    
    localStorage.setItem(this.dataKeys.categories, JSON.stringify(filteredCategories));
    
    return true;
  }

  wouldCreateCircularReference(categoryId, newParentId, categories) {
    let currentId = parseInt(newParentId);
    while (currentId) {
      if (currentId === parseInt(categoryId)) {
        return true;
      }
      const parent = categories.find(cat => cat.id === currentId);
      currentId = parent ? parent.parent_id : null;
    }
    return false;
  }

  // Tags Management
  getTags() {
    return JSON.parse(localStorage.getItem(this.dataKeys.tags) || '[]');
  }

  getTag(id) {
    const tags = this.getTags();
    return tags.find(tag => tag.id === parseInt(id));
  }

  getTagWithArticleCount() {
    const tags = this.getTags();
    const articleTags = JSON.parse(localStorage.getItem(this.dataKeys.articleTags) || '[]');
    
    return tags.map(tag => ({
      ...tag,
      article_count: articleTags.filter(at => at.tag_id === tag.id).length
    }));
  }

  createTag(tagData) {
    const tags = JSON.parse(localStorage.getItem(this.dataKeys.tags) || '[]');
    
    // Check if tag name already exists
    if (tags.some(tag => tag.name.toLowerCase() === tagData.name.toLowerCase())) {
      throw new Error('标签名称已存在');
    }
    
    const newTag = {
      id: this.generateId(),
      ...tagData
    };
    
    tags.push(newTag);
    localStorage.setItem(this.dataKeys.tags, JSON.stringify(tags));
    
    return newTag;
  }

  updateTag(id, tagData) {
    let tags = JSON.parse(localStorage.getItem(this.dataKeys.tags) || '[]');
    const index = tags.findIndex(tag => tag.id === parseInt(id));
    
    if (index === -1) {
      throw new Error('标签不存在');
    }
    
    // Check if tag name already exists (excluding current tag)
    if (tags.some(tag => tag.id !== parseInt(id) && tag.name.toLowerCase() === tagData.name.toLowerCase())) {
      throw new Error('标签名称已存在');
    }
    
    tags[index] = {
      ...tags[index],
      ...tagData
    };
    
    localStorage.setItem(this.dataKeys.tags, JSON.stringify(tags));
    
    return tags[index];
  }

  deleteTag(id) {
    let tags = JSON.parse(localStorage.getItem(this.dataKeys.tags) || '[]');
    
    // Check if tag is used by articles
    const articleTags = JSON.parse(localStorage.getItem(this.dataKeys.articleTags) || '[]');
    const hasArticles = articleTags.some(at => at.tag_id === parseInt(id));
    if (hasArticles) {
      throw new Error('该标签下有文章，无法删除');
    }
    
    const filteredTags = tags.filter(tag => tag.id !== parseInt(id));
    
    if (filteredTags.length === tags.length) {
      throw new Error('标签不存在');
    }
    
    localStorage.setItem(this.dataKeys.tags, JSON.stringify(filteredTags));
    
    return true;
  }

  // Article-Tag Relationships
  getArticleTags(articleId) {
    const articleTags = JSON.parse(localStorage.getItem(this.dataKeys.articleTags) || '[]');
    const tags = this.getTags();
    
    return articleTags
      .filter(at => at.article_id === parseInt(articleId))
      .map(at => tags.find(tag => tag.id === at.tag_id))
      .filter(Boolean);
  }

  updateArticleTags(articleId, tagIds) {
    let articleTags = JSON.parse(localStorage.getItem(this.dataKeys.articleTags) || '[]');
    
    // Remove existing relationships
    articleTags = articleTags.filter(at => at.article_id !== parseInt(articleId));
    
    // Add new relationships
    tagIds.forEach(tagId => {
      articleTags.push({
        article_id: parseInt(articleId),
        tag_id: parseInt(tagId)
      });
    });
    
    localStorage.setItem(this.dataKeys.articleTags, JSON.stringify(articleTags));
  }

  deleteArticleTags(articleId) {
    let articleTags = JSON.parse(localStorage.getItem(this.dataKeys.articleTags) || '[]');
    const filteredArticleTags = articleTags.filter(at => at.article_id !== parseInt(articleId));
    localStorage.setItem(this.dataKeys.articleTags, JSON.stringify(filteredArticleTags));
  }

  // Users Management
  getUsers() {
    return JSON.parse(localStorage.getItem(this.dataKeys.users) || '[]');
  }

  getUser(id) {
    const users = this.getUsers();
    return users.find(user => user.id === parseInt(id));
  }

  // Utility Methods
  exportData() {
    const data = {};
    Object.keys(this.dataKeys).forEach(key => {
      data[key] = JSON.parse(localStorage.getItem(this.dataKeys[key]) || '[]');
    });
    return data;
  }

  importData(data) {
    Object.keys(this.dataKeys).forEach(key => {
      if (data[key]) {
        localStorage.setItem(this.dataKeys[key], JSON.stringify(data[key]));
      }
    });
  }

  clearAllData() {
    if (confirm('确定要清除所有CMS数据吗？此操作不可恢复。')) {
      Object.values(this.dataKeys).forEach(key => {
        localStorage.removeItem(key);
      });
      this.initDefaultData();
      return true;
    }
    return false;
  }
}

// Global instance
window.cmsDataManager = new CMSDataManager();