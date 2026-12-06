# 语义类名与外部样式

组件默认使用 KFL 的主题。需要调整时，在 JSON 节点上配置 `className`，把背景、间距、圆角和主题变量写在应用的 CSS 或 Sass 中。每个节点只接受一个可选的 `className` 字符串，值可以包含多个类名。

## 单组件覆盖

```json
{
  "type": "table",
  "rowKey": "id",
  "rows": [{ "id": 1, "name": "确认主题" }],
  "columns": [{ "key": "name", "title": "任务" }],
  "className": "audit-table"
}
```

```css
.audit-table {
  --kfl-theme-primary: #365b94;
}
.audit-table [data-kfl-part="table-header"] th {
  background: #e7eef9;
  color: #18365b;
}
```

类名会附在组件的外层 DOM 上，默认类名仍会保留。同一页面可以为同一类组件指定不同的语义类名。外部规则遵循常规 CSS 层叠，必要时在默认样式之后加载，或使用更具体的选择器。

Vue 的 `<style scoped>` 可通过 `.page :deep(.audit-table th)` 定位内部元素。使用 CSS Modules 时，可以把模块生成的类名放进配置对象的 `className`。

## 页面级主题

Vue 使用 `<Schema :config="config" class-name="audit-page" />`，React 使用 `<Schema config={config} className="audit-page" />`。默认外层 DOM 只在为 Schema 自身提供 `className` 时生成。

```css
.audit-page {
  --kfl-theme-primary: #365b94;
  --kfl-theme-surface: #f8fbff;
  --kfl-theme-ink: #173350;
  --kfl-theme-danger: #a5213c;
}
```

直用 Vue 或 React 组件时也可传入 `className`。可用 `[data-kfl-component="card"]` 或组件自带类名定位具体元素。表格提供 `table-root`、`table`、`table-header`、`table-body` 和 `row-actions`。表单提供 `form`、`form-control`。弹窗提供 `overlay`、`overlay-header`、`overlay-content`、`overlay-footer`。选项卡提供 `tab-list`、`tab` 和 `tab-panel`。这些名称用在 `data-kfl-part` 选择器上。

尺寸、列宽、虚拟滚动行高等功能参数仍由组件配置控制。HTML Preview 的 iframe 内部样式仍由传入的 HTML 控制。
