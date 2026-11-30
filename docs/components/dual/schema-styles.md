# 样式作用域

`appearance` 可以放在整个 Schema 或任一 JSON 节点。组件仍由同一个 Schema 渲染。只有设置 `appearance` 的位置才增加一个作用域容器。

| 字段 | 作用 |
| --- | --- |
| `scope` | 生成 `data-kfl-scope`，供全局 CSS、测试或主题选择器使用 |
| `className` | 给容器添加应用定义的类名 |
| `style` | 容器内联样式对象。跨端建议用驼峰 CSS 属性和字符串单位，CSS 自定义属性可以直接写 `--变量名` |

## 只重写一个组件

```json
{
  "type": "table",
  "rowKey": "id",
  "rows": [{ "id": 1, "name": "确认主题" }],
  "columns": [{ "key": "name", "title": "任务" }],
  "appearance": {
    "scope": "audit-table",
    "className": "audit-table",
    "style": { "--kfl-theme-primary": "#365b94" }
  }
}
```

```css
[data-kfl-scope="audit-table"] [data-kfl-part="table-header"] th {
  background: #e7eef9;
  color: #18365b;
}
[data-kfl-scope="audit-table"] [data-kfl-part="table-body"] td {
  padding: 1rem;
}
```

普通外部 CSS 在 KFL 的 `@layer kfl` 之上。可直接覆盖颜色、边框、排版、尺寸、布局以及悬停、聚焦和伪元素样式。采用 Vue 的 scoped CSS 时，通过 `:deep()` 访问组件内部元素，例如 `.page :deep([data-kfl-scope="audit-table"] [data-kfl-part="table-header"] th)`。采用 CSS Modules 时，把生成的类名传给 `appearance.className`。作用域之间按标准 CSS 继承，内层可覆盖外层。同一页面可以放多个使用不同作用域的同类组件。

## 页面级主题

Vue 使用 `<Schema :config="config" :appearance="appearance" />`，React 使用 `<Schema config={config} appearance={appearance} />`。两端接收同样的对象。

```ts
const appearance = {
  scope: 'audit-page',
  style: {
    '--kfl-theme-primary': '#365b94',
    '--kfl-theme-surface': '#f8fbff',
    '--kfl-theme-ink': '#173350',
    '--kfl-theme-danger': '#a5213c',
  },
}
```

使用 `[data-kfl-component="card"]` 等选择器定位普通节点，用对应 DOM 元素或原有 `kfl-` 类定位细节。表格提供 `table-root`、`table`、`table-header`、`table-body` 和 `row-actions`。表单提供 `form`、`form-control`。弹窗提供 `overlay`、`overlay-header`、`overlay-content`、`overlay-footer`。选项卡提供 `tab-list`、`tab`、`tab-panel`。

由组件配置计算的动态尺寸和定位通常以行内样式输出，优先使用高度、行高、间距等配置修改，也可以针对该属性使用作用域内的 `!important` 覆盖。行高改动应同步更新虚拟滚动的 `rowHeight`。HTML Preview 的沙箱文档使用自身的 `html` 中的样式，外层作用域控制 iframe 元素。
