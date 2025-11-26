// 测试数据：用于验证通知抽屉组件的完整功能
// 在浏览器控制台执行此脚本以生成测试通知

// 确保AdminLTE和NotificationDrawer已加载
if (typeof AdminLTE !== 'undefined' && typeof AdminLTE.NotificationDrawer !== 'undefined') {
    const notificationDrawer = new AdminLTE.NotificationDrawer('#notificationDrawer');
    
    // 测试数据：不同类型和状态的通知
    const testNotifications = [
        {
            id: 'notif-1',
            title: '系统维护通知',
            message: '系统将于今晚22:00-24:00进行例行维护，期间可能会影响部分功能的使用，请提前做好准备。',
            type: 'system',
            read: false,
            timestamp: Date.now() - 3600000, // 1小时前
            icon: 'fas fa-tools',
            color: 'warning'
        },
        {
            id: 'notif-2',
            title: '新订单提醒',
            message: '您有一个新的订单 #2023-00123，客户已支付，请及时处理。',
            type: 'business',
            read: false,
            timestamp: Date.now() - 7200000, // 2小时前
            icon: 'fas fa-shopping-cart',
            color: 'success'
        },
        {
            id: 'notif-3',
            title: '任务完成提醒',
            message: '您分配的任务 "网站首页优化" 已由张三完成，请查看详情。',
            type: 'task',
            read: true,
            timestamp: Date.now() - 10800000, // 3小时前
            icon: 'fas fa-check-circle',
            color: 'info'
        },
        {
            id: 'notif-4',
            title: '安全警告',
            message: '检测到您的账户在异地登录，如非本人操作请及时修改密码。',
            type: 'system',
            read: false,
            timestamp: Date.now() - 14400000, // 4小时前
            icon: 'fas fa-exclamation-triangle',
            color: 'danger'
        },
        {
            id: 'notif-5',
            title: '数据备份完成',
            message: '系统数据备份已完成，备份文件大小为 1.2GB，存储在服务器 /backup/2023-05-20 目录下。',
            type: 'system',
            read: true,
            timestamp: Date.now() - 18000000, // 5小时前
            icon: 'fas fa-database',
            color: 'primary'
        },
        {
            id: 'notif-6',
            title: '客户反馈',
            message: '客户李四对您的服务提出了新的反馈，请及时查看并回复。',
            type: 'business',
            read: false,
            timestamp: Date.now() - 21600000, // 6小时前
            icon: 'fas fa-comment-dots',
            color: 'info'
        },
        {
            id: 'notif-7',
            title: '新任务分配',
            message: '管理员分配了新任务 "移动端适配优化" 给您，请在3天内完成。',
            type: 'task',
            read: false,
            timestamp: Date.now() - 25200000, // 7小时前
            icon: 'fas fa-tasks',
            color: 'warning'
        },
        {
            id: 'notif-8',
            title: '库存预警',
            message: '产品 "无线耳机" 的库存已低于阈值（当前库存：12），请及时补货。',
            type: 'business',
            read: true,
            timestamp: Date.now() - 28800000, // 8小时前
            icon: 'fas fa-boxes',
            color: 'danger'
        },
        {
            id: 'notif-9',
            title: '版本更新',
            message: 'AdminLTE 4.0.0 版本已发布，包含多项新功能和性能优化，请及时更新。',
            type: 'system',
            read: false,
            timestamp: Date.now() - 32400000, // 9小时前
            icon: 'fas fa-download',
            color: 'primary'
        },
        {
            id: 'notif-10',
            title: '会议提醒',
            message: '明天上午10:00将召开每周项目进度会议，请准时参加。',
            type: 'task',
            read: true,
            timestamp: Date.now() - 36000000, // 10小时前
            icon: 'fas fa-calendar-check',
            color: 'success'
        },
        {
            id: 'notif-11',
            title: '销售额统计',
            message: '今日销售额已达到 50,000 元，完成了今日目标的 120%，继续加油！',
            type: 'business',
            read: false,
            timestamp: Date.now() - 39600000, // 11小时前
            icon: 'fas fa-chart-line',
            color: 'success'
        },
        {
            id: 'notif-12',
            title: '服务器负载警告',
            message: '服务器 CPU 负载已连续 10 分钟超过 80%，请检查是否有异常进程。',
            type: 'system',
            read: false,
            timestamp: Date.now() - 43200000, // 12小时前
            icon: 'fas fa-server',
            color: 'danger'
        }
    ];
    
    // 添加测试通知到localStorage
    testNotifications.forEach(notification => {
        notificationDrawer.addNotification(notification);
    });
    
    // 刷新通知抽屉显示
    notificationDrawer.renderNotifications();
    
    console.log('已添加 12 条测试通知到通知抽屉组件。');
    console.log('测试通知包含：');
    console.log('- 系统通知：4条（2条未读）');
    console.log('- 业务通知：4条（3条未读）');
    console.log('- 任务通知：4条（1条未读）');
    console.log('总计：12条通知，6条未读。');
    console.log('您可以测试以下功能：');
    console.log('1. 查看通知列表和未读计数');
    console.log('2. 标记通知为已读/未读');
    console.log('3. 删除通知');
    console.log('4. 按类型筛选通知');
    console.log('5. 批量操作（全部标为已读、删除已读通知）');
    console.log('6. 加载更多通知（如果有超过10条的情况）');
} else {
    console.error('AdminLTE或NotificationDrawer组件未加载，请确保在正确的页面上执行此脚本。');
}