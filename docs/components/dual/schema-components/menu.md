# 菜单 Schema

`type: "menu"`

## JSON 配置

```json
{
  "type": "menu",
  "label": "工作区",
  "layout": "vertical",
  "defaultExpanded": ["reports"],
  "items": [
    {
      "id": "overview",
      "label": "概览"
    },
    {
      "id": "reports",
      "label": "报告",
      "children": [
        {
          "id": "sales",
          "label": "销售报表",
          "children": [
            { "id": "sales-daily", "label": "每日汇总" },
            { "id": "sales-regions", "label": "地区汇总" }
          ]
        },
        { "id": "inventory", "label": "库存报表" }
      ]
    },
    {
      "id": "settings",
      "label": "设置",
      "disabled": true
    }
  ],
  "changeAction": "recordControl"
}
```

通过 `children` 添加子菜单，可以继续嵌套。点击父项展开或收起子菜单。纵向菜单按层级缩进，横向菜单的顶层子菜单以下拉面板显示，一次展开一个面板。省略 `layout` 时，可用旧的 `horizontal: true` 开启横向布局，默认布局为纵向。

在 `actions` 中注册 `recordControl`，选中叶子项时会收到该项的 `id`。纵向菜单会展开已选中项所在的分支，横向菜单会在顶栏标出所在分支。将父项设为 `disabled` 会禁用该分支及其子项。

## 配置字段

| 字段 | 必填 | 类型 |
| --- | --- | --- |
| `anchorId` | 否 | `string` |
| `propsFrom` | 否 | `Readonly&lt;Record&lt;string, string&gt;&gt;` |
| `key` | 否 | `string` |
| `className` | 否 | `string` |
| `label` | 是 | `string` |
| `items` | 是 | `readonly TreeItem[]` |
| `selected` | 否 | `string` |
| `defaultSelected` | 否 | `string` |
| `defaultExpanded` | 否 | `readonly string[]`，默认展开的分支 ID |
| `layout` | 否 | `horizontal` 或 `vertical` |
| `horizontal` | 否 | `boolean`，兼容旧配置 |
| `changeAction` | 否 | `string` |

每个菜单项使用唯一的 `id`。菜单项可使用 `label` 设置名称、`disabled` 禁用交互，以及 `children` 配置下一级。

[查看样式作用域](../schema-styles) · [返回配置组件](../config-components)
