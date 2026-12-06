/*
 * @Author: FirstsnowLucky firstsnow1119@163.com
 * @Date: 2025-04-16 15:56:41
 * @LastEditors: FirstsnowLucky firstsnow1119@163.com
 * @LastEditTime: 2025-05-16 17:57:38
 * @FilePath: \kfl-component\docs\.vitepress\config.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
const componentGroup = (text, entries) => ({
  text,
  collapsed: false,
  items: entries.map(([slug, label]) => ({
    text: label,
    link: '/components/dual/schema-components/' + slug
  }))
})

const componentGroups = [
  componentGroup("基础组件", [
    ["button", "Button 按钮"],
    ["button-group", "ButtonGroup 按钮组"],
    ["async-button", "AsyncButton 异步按钮"],
    ["icon", "Icon 图标"],
    ["text", "Text 文本"],
    ["typography", "Typography 排版文本"],
    ["link", "Link 链接"],
    ["divider", "Divider 分隔线"]
  ]),
  componentGroup("布局与容器", [
    ["group", "Group 分组"],
    ["slot", "Slot 插槽"],
    ["flex", "Flex 弹性布局"],
    ["space", "Space 间距"],
    ["grid", "Grid 网格布局"],
    ["card", "Card 卡片"],
    ["splitter", "Splitter 分割面板"],
    ["affix", "Affix 粘性容器"],
    ["scrollbar", "Scrollbar 滚动容器"]
  ]),
  componentGroup("导航组件", [
    ["breadcrumb", "Breadcrumb 面包屑"],
    ["menu", "Menu 菜单"],
    ["dropdown", "Dropdown 下拉菜单"],
    ["anchor", "Anchor 页内锚点"],
    ["steps", "Steps 步骤条"],
    ["tabs", "Tabs 选项卡"],
    ["pagination", "Pagination 分页"],
    ["backtop", "Backtop 返回顶部"]
  ]),
  componentGroup("表单与数据录入", [
    ["form", "Form 表单"],
    ["input", "Input 文本输入"],
    ["textarea", "Textarea 多行输入"],
    ["input-number", "InputNumber 数字输入"],
    ["select", "Select 下拉选择"],
    ["autocomplete", "Autocomplete 自动完成"],
    ["checkbox", "Checkbox 复选框"],
    ["checkbox-group", "CheckboxGroup 复选组"],
    ["radio-group", "RadioGroup 单选组"],
    ["switch", "Switch 开关"],
    ["segmented", "Segmented 分段控制"],
    ["slider", "Slider 滑块"],
    ["rate", "Rate 评分"],
    ["cascader", "Cascader 级联选择"],
    ["tree-select", "TreeSelect 树选择"],
    ["transfer", "Transfer 穿梭框"],
    ["date-picker", "DatePicker 日期选择"],
    ["time-picker", "TimePicker 时间选择"],
    ["date-time-picker", "DateTimePicker 日期时间选择"],
    ["color-picker", "ColorPicker 颜色选择"],
    ["upload", "Upload 文件选择"]
  ]),
  componentGroup("数据展示", [
    ["table", "Table 表格"],
    ["tree", "Tree 树"],
    ["list", "List 列表"],
    ["descriptions", "Descriptions 描述列表"],
    ["statistic", "Statistic 统计数值"],
    ["calendar", "Calendar 日历"],
    ["timeline", "Timeline 时间线"],
    ["collapse", "Collapse 折叠面板"],
    ["image", "Image 图片"],
    ["avatar", "Avatar 头像"],
    ["avatar-group", "AvatarGroup 头像组"],
    ["badge", "Badge 徽标"],
    ["tag", "Tag 标签"],
    ["carousel", "Carousel 轮播"],
    ["waterfall", "Waterfall 瀑布流"],
    ["watermark", "Watermark 水印"],
    ["html-preview", "HtmlPreview HTML 预览"]
  ]),
  componentGroup("反馈与浮层", [
    ["alert", "Alert 提示"],
    ["message", "Message 消息"],
    ["notification", "Notification 通知"],
    ["empty", "Empty 空状态"],
    ["result", "Result 结果"],
    ["progress", "Progress 进度条"],
    ["spinner", "Spinner 加载指示"],
    ["skeleton", "Skeleton 骨架屏"],
    ["overlay", "Overlay 弹窗与抽屉"],
    ["popconfirm", "Popconfirm 气泡确认"],
    ["tooltip", "Tooltip 文字提示"],
    ["popover", "Popover 弹出内容"],
    ["transition", "Transition 过渡"]
  ])
]

module.exports = {
  title: 'KFL-UI',
  description: '支持 Vue 3 与 React 的组件库',
  lang: 'zh-CN',
  base: '/',
  head: [
    ['meta', { name: 'theme-color', content: '#3eaf7c' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black' }]
  ],
  themeConfig: {
    logo: 'https://avatars.githubusercontent.com/u/111073041?v=4',
    nav: [
      { text: '首页', link: '/' },
      { text: '指南', link: '/guide/' },
      { text: '组件', link: '/components/dual/config-components' },
      { text: '路由', link: '/components/router/index' },
      { text: 'GitHub', link: 'https://github.com/Fristsnow' }
    ],
    sidebar: {
      '/guide/': [
        {
          text: '指南',
          items: [
            { text: '介绍', link: '/guide/' },
            { text: '快速开始', link: '/guide/getting-started' },
            { text: '安装', link: '/components/dual/' }
          ]
        }
      ],
      '/components/': [
        {
          text: '配置指南',
          items: [
            { text: '使用指南', link: '/components/dual/' },
            { text: 'JSON 配置渲染', link: '/components/dual/schema' },
            { text: '全部组件索引', link: '/components/dual/config-components' },
            { text: '样式作用域', link: '/components/dual/schema-styles' },
            { text: '组件覆盖清单', link: '/components/dual/coverage' }
          ]
        },
        ...componentGroups,
        {
          text: '组件用法与演示',
          collapsed: true,
          items: [
            { text: '表格', link: '/components/dual/table' },
            { text: '表单', link: '/components/dual/form' },
            { text: '弹窗与抽屉', link: '/components/dual/overlay' },
            { text: '图片', link: '/components/dual/image' },
            { text: '异步按钮', link: '/components/dual/async-button' },
            { text: '瀑布流', link: '/components/dual/waterfall' },
            { text: '选项卡', link: '/components/dual/tabs' },
            { text: '过渡', link: '/components/dual/transition' },
            { text: '图标', link: '/components/Basic/icon' },
            { text: '树', link: '/components/dataShow/tree' },
            { text: '复选框', link: '/components/form/checkbox' },
            { text: 'HTML 预览', link: '/components/others/html-preview' }
          ]
        },
        {
          text: 'java工具指南',
          items: [
            { text: 'java的迁移工具开发版', link: '/components/kfl-migrate/index' },
            { text: 'java的迁移工具jar包版', link: '/components/kfl-migrate/jarIndex' },
          ]
        },
        {
          text: '路由',
          items: [
            { text: 'JSON 路由与自动页面发现', link: '/components/router/index' },
          ]
        }
      ]
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/Fristsnow' }
    ],
    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2025-present FirstsnowLucky'
    },
    lastUpdated: {
      text: '最后更新时间'
    },
    docsDir: 'docs',
    editLink: {
      pattern: 'https://github.com/your-username/kfl-component/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页'
    }
  }
}
