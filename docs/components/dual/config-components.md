# 配置组件

这些组件由 KFL 自研，Vue 和 React 共用配置、状态逻辑和 Sass 样式。所有示例通过 `Schema` 渲染。测试项目的 `play/src/json` 包含可直接复用的配置。

## 基础和布局

| 类型 | 主要配置 |
| --- | --- |
| `typography` | `text`、`as`（`p`、`h2`、`h3`、`strong`、`small`、`code`）、`tone` |
| `link` | `label`、`href`、`newTab`、`underline` |
| `divider` | `label`、`align` |
| `flex` | `children`、`gap`、`direction`、`wrap`、`justify`、`align` |
| `grid` | `children`、`minWidth`、`gap`，按可用宽度排列 |
| `card` | `title`、`subtitle`、`children`、`footer`、`bordered` |

## 展示和反馈

| 类型 | 主要配置 |
| --- | --- |
| `avatar` | `name`、`src`、`size`、`shape`，图片加载失败显示名字缩写 |
| `badge` | `value`、`max`、`dot`、`tone`、`label`、`children` |
| `tag` | `label`、`tone`、`closable`、`closeAction` |
| `alert` | `title`、`children`、`tone`、`closable`、`closeAction` |
| `empty`、`result` | `title`、`description`、`children`，`result` 支持 `tone` |
| `progress` | `value`、`max`、`showValue`、`label`、`tone` |
| `spinner`、`skeleton` | 加载指示的 `label` 和 `size`，骨架屏的 `label`、`avatar` 和 `lines` |
| `statistic` | `label`、`value`、`precision`、`prefix`、`suffix` |
| `tooltip`、`popover` | 提示文字用 `text`，点击展开的弹出内容用 `label` 和 `title`，通过 `children` 传入内容 |
| `descriptions` | `label`、`columns`、`items: [{ label, content }]` |
| `list` | `label`、`items: [{ id, title, description, content }]`、`emptyText` |
| `calendar` | `label`、`value`／`defaultValue`、`min`、`max`、`changeAction`，日期格式为 `YYYY-MM-DD` |

`tone` 接受 `neutral`、`info`、`success`、`warning`、`danger`。可关闭的标签和提示关闭后会向注册的动作传入 `false`。

## 导航和结构

| 类型 | 主要配置 |
| --- | --- |
| `breadcrumb` | `items: [{ label, href }]`、`separator` |
| `steps` | `items: [{ label, description, disabled }]`、`current`、`vertical`、`action` |
| `timeline` | `items: [{ title, time, tone, content }]`、`reverse` |
| `collapse` | `items: [{ id, label, content, disabled }]`、`defaultOpen`、`accordion`、`changeAction` |
| `pagination` | `total`、`pageSize`、`page`／`defaultPage`、`changeAction` |
| `anchor` | `items: [{ id, label }]`，目标节点设置同名 `anchorId` |
| `tree`、`menu` | `label`、`items: [{ id, label, disabled, children }]`、`selected`／`defaultSelected`、`changeAction`。Tree 可配置 `defaultExpanded`，Menu 可配置 `layout` 为 `horizontal` 或 `vertical` |
| `dropdown` | `label`、`items: [{ id, label, disabled }]`、`action` |

页码从 1 开始，步骤下标从 0 开始。折叠面板变化时回传打开项 ID 数组。

## 输入和选择

| 类型 | 主要配置 |
| --- | --- |
| `input`、`textarea` | 文本类型、占位符和最大长度。多行输入支持 `rows` |
| `inputNumber`、`slider` | `min`、`max`、`step`，数值输入清空时返回空字符串 |
| `select`、`radioGroup`、`checkboxGroup`、`segmented` | `options: [{ value, label, disabled }]`，Select 支持 `multiple` |
| `switch` | `checked`／`defaultChecked`，回传布尔值 |
| `datePicker`、`timePicker`、`dateTimePicker`、`colorPicker` | 使用浏览器原生输入界面，样式和交互细节随平台变化 |
| `autocomplete` | `options` 和 `placeholder`，支持输入任意文本 |
| `rate` | `max`，支持键盘操作，回传评分整数 |
| `upload` | `accept`、`multiple`，动作会收到所选的 `File[]`，上传由应用回调完成 |
| `treeSelect`、`cascader` | `items: [{ id, label, disabled, children }]`，分别回传单个 ID 或路径 ID 数组 |
| `transfer` | `options: [{ value, label, disabled }]`，回传右侧选项值数组 |

交互控件通常使用 `label`、`defaultValue` 和 `changeAction`。使用 `value` 或 `checked` 可让应用控制状态。配置里的 `propsFrom` 把控件属性绑定到 `data` 的顶层字段，例如：

```json
{
  "type": "card",
  "title": "通知设置",
  "children": [
    {
      "type": "switch",
      "label": "启用邮件提醒",
      "propsFrom": { "checked": "mailEnabled" },
      "changeAction": "setMailEnabled"
    },
    { "type": "slot", "name": "notificationHelp", "fallback": "修改后自动保存。" }
  ]
}
```

传入 `data.mailEnabled`，并在 `actions.setMailEnabled({ value })` 中更新应用状态。正文、面板、页脚等可配置内容支持文本、节点或节点数组，也可使用 `slot` 节点调用具名插槽。动态列表中的配置节点可设置 `key`，让交互状态随节点移动。

[返回 JSON 配置渲染指南](./schema)



## 交互与工具

| 类型 | 主要配置 |
| --- | --- |
| `carousel` | `label`、`items: [{ id, label, content }]`、`index`／`defaultIndex`、`loop`、`changeAction`，索引从 0 开始 |
| `popconfirm` | `label`、`title`、`content`、`confirmText`、`cancelText`、`action` |
| `message`、`notification` | `title`、`content`、`tone`、`closable`、`closeAction`，作为页面内节点渲染 |
| `checkbox` | `label`、`checked`／`defaultChecked`、`disabled`、`indeterminate`、`changeAction` |
| `icon` | `name`、`label`、`size`，内置 check、close、info 等常用符号 |
| `htmlPreview` | `title`、`html`、`height`，HTML 在禁止脚本执行的 iframe 沙箱中渲染 |
| `affix`、`scrollbar`、`backtop` | 粘性容器用 `offset`，滚动容器用 `label` 和 `height`，返回顶部可用 `targetId` 指定容器 |
| `watermark` | `text`、`opacity`、`children` |
| `splitter` | `first`、`second`、`label`、`min`、`max`、`value`／`defaultValue`、`vertical`、`changeAction`，通过滑块调整面板比例 |

## 测试页的配置目录

`play/src/json/index.ts` 只负责组合，页面使用一次 `Schema` 挂载。

- `tasks/` 分开存任务工作台、任务编辑抽屉和批量完成弹窗。
- `waterfall.json` 存图文瀑布流和 mock 分页配置。
- `components/` 分开存展台元数据及展示反馈、导航布局、输入选择、结构化数据、交互工具五组配置。

增加演示时，优先更新所属分类的 JSON。新增分类可以单独建文件，再导入 `index.ts`。

## 每个组件的 Schema

- [排版文本 `typography`](./schema-components/typography)
- [链接 `link`](./schema-components/link)
- [分隔线 `divider`](./schema-components/divider)
- [弹性布局 `flex`](./schema-components/flex)
- [网格布局 `grid`](./schema-components/grid)
- [卡片 `card`](./schema-components/card)
- [头像 `avatar`](./schema-components/avatar)
- [徽标 `badge`](./schema-components/badge)
- [标签 `tag`](./schema-components/tag)
- [提示 `alert`](./schema-components/alert)
- [空状态 `empty`](./schema-components/empty)
- [结果 `result`](./schema-components/result)
- [进度条 `progress`](./schema-components/progress)
- [加载指示 `spinner`](./schema-components/spinner)
- [骨架屏 `skeleton`](./schema-components/skeleton)
- [统计数值 `statistic`](./schema-components/statistic)
- [面包屑 `breadcrumb`](./schema-components/breadcrumb)
- [步骤条 `steps`](./schema-components/steps)
- [时间线 `timeline`](./schema-components/timeline)
- [折叠面板 `collapse`](./schema-components/collapse)
- [分页 `pagination`](./schema-components/pagination)
- [开关 `switch`](./schema-components/switch)
- [分段控制 `segmented`](./schema-components/segmented)
- [滑块 `slider`](./schema-components/slider)
- [文本输入 `input`](./schema-components/input)
- [多行输入 `textarea`](./schema-components/textarea)
- [数字输入 `inputNumber`](./schema-components/input-number)
- [下拉选择 `select`](./schema-components/select)
- [复选组 `checkboxGroup`](./schema-components/checkbox-group)
- [日期选择 `datePicker`](./schema-components/date-picker)
- [时间选择 `timePicker`](./schema-components/time-picker)
- [日期时间选择 `dateTimePicker`](./schema-components/date-time-picker)
- [颜色选择 `colorPicker`](./schema-components/color-picker)
- [自动完成 `autocomplete`](./schema-components/autocomplete)
- [评分 `rate`](./schema-components/rate)
- [文件选择 `upload`](./schema-components/upload)
- [文字提示 `tooltip`](./schema-components/tooltip)
- [弹出内容 `popover`](./schema-components/popover)
- [单选组 `radioGroup`](./schema-components/radio-group)
- [树 `tree`](./schema-components/tree)
- [树选择 `treeSelect`](./schema-components/tree-select)
- [级联选择 `cascader`](./schema-components/cascader)
- [穿梭框 `transfer`](./schema-components/transfer)
- [描述列表 `descriptions`](./schema-components/descriptions)
- [列表 `list`](./schema-components/list)
- [菜单 `menu`](./schema-components/menu)
- [下拉菜单 `dropdown`](./schema-components/dropdown)
- [页内锚点 `anchor`](./schema-components/anchor)
- [轮播 `carousel`](./schema-components/carousel)
- [气泡确认 `popconfirm`](./schema-components/popconfirm)
- [消息 `message`](./schema-components/message)
- [通知 `notification`](./schema-components/notification)
- [复选框 `checkbox`](./schema-components/checkbox)
- [图标 `icon`](./schema-components/icon)
- [HTML 预览 `htmlPreview`](./schema-components/html-preview)
- [粘性容器 `affix`](./schema-components/affix)
- [返回顶部 `backtop`](./schema-components/backtop)
- [滚动容器 `scrollbar`](./schema-components/scrollbar)
- [水印 `watermark`](./schema-components/watermark)
- [分割面板 `splitter`](./schema-components/splitter)
- [日历 `calendar`](./schema-components/calendar)
- [分组 `group`](./schema-components/group)
- [文本 `text`](./schema-components/text)
- [插槽 `slot`](./schema-components/slot)
- [按钮 `button`](./schema-components/button)
- [表格 `table`](./schema-components/table)
- [表单 `form`](./schema-components/form)
- [弹窗与抽屉 `overlay`](./schema-components/overlay)
- [图片 `image`](./schema-components/image)
- [异步按钮 `asyncButton`](./schema-components/async-button)
- [瀑布流 `waterfall`](./schema-components/waterfall)
- [过渡 `transition`](./schema-components/transition)
- [选项卡 `tabs`](./schema-components/tabs)

## 补充组件

- [Space 间距](./schema-components/space)
- [ButtonGroup 按钮组](./schema-components/button-group)
- [AvatarGroup 头像组](./schema-components/avatar-group)
