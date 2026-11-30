# 自研组件覆盖清单

Ant Design 和 Element Plus 的基础组件目录是功能参考。下表按 KFL 当前功能记录覆盖情况，基础实现和完整对标分别验收。

- [Ant Design 官方组件目录](https://ant.design/components/overview/)
- [Element Plus 官方组件目录](https://element-plus.org/en-US/component/overview.html)

| 领域 | 已能通过 JSON 使用 | 待开发或扩展 |
| --- | --- | --- |
| 基础 | Button、Icon、Typography、Text、Link、Scrollbar | FloatButton、Border 和 Color 的独立文档体系、图标集扩展 |
| 布局 | Divider、Flex、响应式 Grid、Space（组间距）、Masonry（Waterfall）、Splitter（拖动滑块或键盘调整） | Layout、Layout Container、栅格跨列与断点配置 |
| 配置 | Schema、Sass 主题变量 | ConfigProvider 的全局默认值和语言切换、App、Util |
| 导航 | Affix、Anchor、Backtop、Breadcrumb、Dropdown、Menu、Pagination、Steps、Tabs | Page Header、复杂菜单模式和分页项跳转 |
| 表单 | Autocomplete、Cascader、Checkbox、ColorPicker（浏览器原生）、DatePicker、DateTimePicker、Form、Input、InputNumber、Radio、Rate、Select、Slider、Switch、TimePicker、Transfer、TreeSelect、Upload（文件选择） | 独立 Color Picker Panel、Date Picker Panel、Input Tag、Input OTP、Mentions、Virtualized Select、Time Select、内置上传传输层，以及复杂控件的进阶功能 |
| 数据展示 | Avatar、Badge、Calendar、Card、Carousel、Collapse、Descriptions、Empty、Image、Infinite Scroll（手动加载下一页）、List、Popover、Segmented、Statistic、Table、Tag、Timeline、Tooltip、Tree、Virtualized Table | Listy、QRCode、Tour、Virtualized Tree，以及表格和树的进阶功能 |
| 反馈 | Alert、Dialog／Modal、Drawer、Loading／Spin、Message、Notification、Popconfirm、Progress、Result、Skeleton、Watermark、Transition | Message Box、应用级消息队列、自动关闭和多容器管理 |
| 其他 | HTML Preview（沙箱渲染） | BorderBeam |
| Ant Design Pro 扩展 | — | ProLayout、ProForm、ProTable、ProDescriptions、ProList、EditableProTable |

表格已覆盖排序、筛选、分页、行选择、操作列、固定表头和列、固定行高虚拟滚动及插槽。多列联合排序、树形表格、复杂表头、合并单元格和拖拽仍待实现。完整配置见 [配置组件](./config-components)。
