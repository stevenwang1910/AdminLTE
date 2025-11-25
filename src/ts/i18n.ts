// 从全局对象上获取i18next和LanguageDetector模块
const i18next = (window as any).i18next;
const LanguageDetector = (window as any).i18nextBrowserLanguageDetector;

// 确保i18next和LanguageDetector模块被正确导入
if (!i18next) {
  throw new Error('i18next module not found');
}

if (!LanguageDetector) {
  throw new Error('i18next-browser-languagedetector module not found');
}

// 语言资源
const resources = {
  en: {
    translation: {
      // 导航菜单
      'dashboard': 'Dashboard',
      'theme_generate': 'Theme Generate',
      'widgets': 'Widgets',
      'layout': 'Layout Options',
      'UI': 'UI Elements',
      'forms': 'Forms',
      'tables': 'Tables',
      'charts': 'Charts',
      'calendar': 'Calendar',
      'mailbox': 'Mailbox',
      'examples': 'Examples',
      'documentation': 'Documentation',
      
      // 按钮
      'save': 'Save',
      'cancel': 'Cancel',
      'submit': 'Submit',
      'reset': 'Reset',
      'edit': 'Edit',
      'delete': 'Delete',
      'add': 'Add',
      'close': 'Close',
      
      // 标签
      'name': 'Name',
      'email': 'Email',
      'password': 'Password',
      'confirm_password': 'Confirm Password',
      'phone': 'Phone',
      'address': 'Address',
      'role': 'Role',
      'status': 'Status',
      'created_at': 'Created At',
      'updated_at': 'Updated At',
      
      // 提示信息
      'success': 'Success',
      'error': 'Error',
      'warning': 'Warning',
      'info': 'Info',
      'confirm_delete': 'Are you sure you want to delete this item?',
      'save_success': 'Data saved successfully',
      'save_error': 'Error saving data',
      'delete_success': 'Item deleted successfully',
      'delete_error': 'Error deleting item',
      
      // 表单验证
      'required_field': 'This field is required',
      'invalid_email': 'Please enter a valid email address',
      'password_mismatch': 'Passwords do not match',
      'min_length': 'Minimum length is {{length}} characters',
      'max_length': 'Maximum length is {{length}} characters',
    }
  },
  zh: {
    translation: {
      // 导航菜单
      'dashboard': '仪表盘',
      'theme_generate': '主题生成',
      'widgets': '小部件',
      'layout': '布局选项',
      'UI': 'UI元素',
      'forms': '表单',
      'tables': '表格',
      'charts': '图表',
      'calendar': '日历',
      'mailbox': '邮箱',
      'examples': '示例',
      'documentation': '文档',
      
      // 按钮
      'save': '保存',
      'cancel': '取消',
      'submit': '提交',
      'reset': '重置',
      'edit': '编辑',
      'delete': '删除',
      'add': '添加',
      'close': '关闭',
      
      // 标签
      'name': '姓名',
      'email': '邮箱',
      'password': '密码',
      'confirm_password': '确认密码',
      'phone': '电话',
      'address': '地址',
      'role': '角色',
      'status': '状态',
      'created_at': '创建时间',
      'updated_at': '更新时间',
      
      // 提示信息
      'success': '成功',
      'error': '错误',
      'warning': '警告',
      'info': '信息',
      'confirm_delete': '您确定要删除此项目吗？',
      'save_success': '数据保存成功',
      'save_error': '保存数据失败',
      'delete_success': '项目删除成功',
      'delete_error': '删除项目失败',
      
      // 表单验证
      'required_field': '此字段为必填项',
      'invalid_email': '请输入有效的邮箱地址',
      'password_mismatch': '密码不匹配',
      'min_length': '最小长度为{{length}}个字符',
      'max_length': '最大长度为{{length}}个字符',
    }
  }
};

// 初始化i18next
const i18nPromise = i18next
  .use(LanguageDetector)
  .init({
    resources,
    lng: 'zh', // 默认语言设置为中文
    fallbackLng: 'en',
    debug: false,
    interpolation: {
      escapeValue: false // 不需要转义HTML
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage']
    }
  });

export default i18next;
export { i18nPromise };
