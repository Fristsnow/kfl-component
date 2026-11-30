export default {
    title: '首页',
    redirect: '/components',
    children: [
        { path: 'components', name: 'components', meta: { title: '组件测试' } },
        {
            path: 'tools',
            name: 'tools',
            meta: { title: '工具' }
        }
    ]
}
