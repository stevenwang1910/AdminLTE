import i18next from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// 语言资源
const resources = {
  en: {
    translation: {
      // 导航菜单
      'dashboard': 'Dashboard',
      'widgets': 'Widgets',
      'layout': 'Layout Options',
      'UI': 'UI Components',
      'forms': 'Forms',
      'tables': 'Tables',
      'charts': 'Charts',
      'icons': 'Icons',
      'notifications': 'Notifications',
      'examples': 'Examples',
      'login': 'Login',
      'register': 'Register',
      'lockscreen': 'Lockscreen',
      'profile': 'Profile',
      'settings': 'Settings',
      'logout': 'Logout',
      
      // 按钮
      'save': 'Save',
      'cancel': 'Cancel',
      'submit': 'Submit',
      'reset': 'Reset',
      'close': 'Close',
      'edit': 'Edit',
      'delete': 'Delete',
      'add': 'Add',
      'view': 'View',
      
      // 标签
      'username': 'Username',
      'email': 'Email',
      'password': 'Password',
      'confirm_password': 'Confirm Password',
      'name': 'Name',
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
      'data_saved': 'Data saved successfully',
      'data_deleted': 'Data deleted successfully',
      'please_fill_required_fields': 'Please fill in all required fields',
      'invalid_email': 'Invalid email address',
      'password_mismatch': 'Passwords do not match',
      'login_success': 'Login successful',
      'login_failed': 'Login failed',
      'register_success': 'Registration successful',
      'register_failed': 'Registration failed',
      
      // 其他
      'welcome': 'Welcome',
      'dashboard_description': 'Dashboard description',
      'no_data_available': 'No data available',
      'loading': 'Loading...',
      'search': 'Search',
      'filter': 'Filter',
      'export': 'Export',
      'import': 'Import',
    }
  },
  zh: {
    translation: {
      // 导航菜单
      'dashboard': '仪表板',
      'widgets': '小部件',
      'layout': '布局选项',
      'UI': 'UI组件',
      'forms': '表单',
      'tables': '表格',
      'charts': '图表',
      'icons': '图标',
      'notifications': '通知',
      'examples': '示例',
      'login': '登录',
      'register': '注册',
      'lockscreen': '锁屏',
      'profile': '个人资料',
      'settings': '设置',
      'logout': '退出登录',
      
      // 按钮
      'save': '保存',
      'cancel': '取消',
      'submit': '提交',
      'reset': '重置',
      'close': '关闭',
      'edit': '编辑',
      'delete': '删除',
      'add': '添加',
      'view': '查看',
      
      // 标签
      'username': '用户名',
      'email': '邮箱',
      'password': '密码',
      'confirm_password': '确认密码',
      'name': '姓名',
      'role': '角色',
      'status': '状态',
      'created_at': '创建时间',
      'updated_at': '更新时间',
      
      // 提示信息
      'success': '成功',
      'error': '错误',
      'warning': '警告',
      'info': '信息',
      'confirm_delete': '您确定要删除这个项目吗？',
      'data_saved': '数据保存成功',
      'data_deleted': '数据删除成功',
      'please_fill_required_fields': '请填写所有必填字段',
      'invalid_email': '无效的邮箱地址',
      'password_mismatch': '密码不匹配',
      'login_success': '登录成功',
      'login_failed': '登录失败',
      'register_success': '注册成功',
      'register_failed': '注册失败',
      
      // 其他
      'welcome': '欢迎',
      'dashboard_description': '仪表板描述',
      'no_data_available': '没有可用数据',
      'loading': '加载中...',
      'search': '搜索',
      'filter': '筛选',
      'export': '导出',
      'import': '导入',
    }
  }
};

// 初始化i18next
i18next
  .use(LanguageDetector)
  .init({
    resources,
    fallbackLng: 'en',
    debug: false,
    interpolation: {
      escapeValue: false, // 不需要转义HTML
    },
    detection: {
      order: ['localStorage', 'cookie', 'navigator', 'htmlTag'],
      caches: ['localStorage', 'cookie'],
    },
  });

export default i18next;
