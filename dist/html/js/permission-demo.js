// 权限管理系统使用示例

// 页面加载完成后初始化权限管理
$(document).ready(function() {
  // 初始化权限管理器
  const permissionManager = new PermissionManager();

  // 从服务器获取用户权限配置
  $.getJSON('js/permission-example.json', function(config) {
    // 设置用户权限
    permissionManager.setUserPermission(config);

    // 监听权限更新事件
    permissionManager.on('permissionUpdated', function(permissions) {
      console.log('权限已更新:', permissions);
      // 这里可以添加权限更新后的处理逻辑
    });

    // 监听路由变化事件
    permissionManager.on('routeChanged', function(route) {
      console.log('路由已变化:', route);
      // 这里可以添加路由变化后的处理逻辑
    });

    // 动态控制页面元素的可见性
    permissionManager.controlElementVisibility();

    // 动态控制路由访问
    permissionManager.controlRouteAccess();
  });

  // 示例：登录后更新权限
  $('#login-btn').click(function() {
    // 模拟登录请求
    $.post('/api/login', { username: 'test', password: '123456' }, function(response) {
      // 更新用户权限
      permissionManager.setUserPermission(response.permissions);
    });
  });

  // 示例：检查特定元素的权限
  $('#check-btn').click(function() {
    const hasPermission = permissionManager.hasPermission('Dashboard');
    console.log('是否有权限访问Dashboard:', hasPermission);
  });

  // 示例：检查特定路由的权限
  $('#check-route-btn').click(function() {
    const hasPermission = permissionManager.hasRoutePermission('/dashboard');
    console.log('是否有权限访问/dashboard:', hasPermission);
  });
});