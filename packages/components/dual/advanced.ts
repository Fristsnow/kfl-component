import type { SchemaAppearance, SchemaContent } from './schema'
import type { Runtime } from './native'

interface Base<T extends string> { type: T; key?: string; anchorId?: string; appearance?: SchemaAppearance; propsFrom?: Readonly<Record<string, string>> }
interface Item {
  id: string
  label: string
  disabled?: boolean
  children?: readonly Item[]
}
interface Choice { value: string; label: string; disabled?: boolean }

export type AdvancedNode =
  | (Base<'tree'> & { label: string; items: readonly Item[]; selected?: string; defaultSelected?: string; defaultExpanded?: readonly string[]; changeAction?: string })
  | (Base<'treeSelect'> & { label: string; items: readonly Item[]; value?: string; defaultValue?: string; changeAction?: string })
  | (Base<'cascader'> & { label: string; items: readonly Item[]; value?: readonly string[]; defaultValue?: readonly string[]; changeAction?: string })
  | (Base<'transfer'> & { label: string; options: readonly Choice[]; value?: readonly string[]; defaultValue?: readonly string[]; changeAction?: string })
  | (Base<'descriptions'> & { label: string; items: readonly { label: string; content: SchemaContent }[]; columns?: number })
  | (Base<'list'> & { label: string; items: readonly { id: string; title: string; description?: string; content?: SchemaContent }[]; emptyText?: string })
  | (Base<'menu'> & { label: string; items: readonly Item[]; selected?: string; defaultSelected?: string; horizontal?: boolean; changeAction?: string })
  | (Base<'dropdown'> & { label: string; items: readonly Omit<Item, 'children'>[]; action: string })
  | (Base<'anchor'> & { label?: string; items: readonly { id: string; label: string }[] })
  | (Base<'carousel'> & { label: string; items: readonly { id: string; label: string; content: SchemaContent }[]; index?: number; defaultIndex?: number; loop?: boolean; changeAction?: string })
  | (Base<'popconfirm'> & { label: string; title: string; content?: SchemaContent; confirmText?: string; cancelText?: string; action: string })
  | (Base<'message' | 'notification'> & { title: string; content?: SchemaContent; tone?: 'neutral' | 'info' | 'success' | 'warning' | 'danger'; closable?: boolean; closeAction?: string })
  | (Base<'checkbox'> & { label: string; checked?: boolean; defaultChecked?: boolean; disabled?: boolean; indeterminate?: boolean; changeAction?: string })
  | (Base<'icon'> & { name: 'check' | 'close' | 'info' | 'warning' | 'add' | 'remove' | 'left' | 'right' | 'up' | 'down' | 'more'; label?: string; size?: number })
  | (Base<'htmlPreview'> & { title: string; html: string; height?: number })
  | (Base<'affix'> & { children: SchemaContent; offset?: number })
  | (Base<'backtop'> & { label?: string; targetId?: string })
  | (Base<'scrollbar'> & { label: string; height?: number; children: SchemaContent })
  | (Base<'watermark'> & { text: string; opacity?: number; children: SchemaContent })
  | (Base<'splitter'> & { label: string; first: SchemaContent; second: SchemaContent; value?: number; defaultValue?: number; min?: number; max?: number; vertical?: boolean; changeAction?: string })
  | (Base<'calendar'> & { label: string; value?: string; defaultValue?: string; min?: string; max?: string; changeAction?: string })

function calendarDate(value: string | undefined): Date | undefined {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined
  const date = new Date(value + 'T00:00:00Z')
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value ? date : undefined
}

export function renderAdvanced<N>(node: AdvancedNode, { element, content, read, write, invoke, id }: Runtime<N>): N {
  const el = (tag: string, attrs: Record<string, unknown>, ...children: (N | undefined)[]) =>
    element(tag, attrs, ...children.filter((child): child is N => child !== undefined))
  const text = (tag: string, children: string, attrs: Record<string, unknown> = {}) => el(tag, { ...attrs, children })
  const button = (label: string, attrs: Record<string, unknown>) => text('button', label, { type: 'button', ...attrs })
  const change = (name: string | undefined, value: unknown, controlled = false) => {
    if (!controlled) write(value)
    invoke(name, value)
  }
  const option = (value: string, label: string, disabled?: boolean) => text('option', label, { key: value, value, disabled })

  switch (node.type) {
    case 'tree':
    case 'menu': {
      const selected = node.selected ?? read() ?? node.defaultSelected
      const isTree = node.type === 'tree'
      const expanded = node.type === 'tree' ? node.defaultExpanded ?? [] : []
      const { changeAction, selected: controlledSelection } = node
      function items(nodes: readonly Item[], disabled = false): N[] {
        return nodes.map(item => {
          const inaccessible = disabled || !!item.disabled
          const select = () => change(changeAction, item.id, controlledSelection !== undefined)
          const branch = item.children?.length
          return el('li', { key: item.id },
            branch && item.children ? el('details', { open: expanded.includes(item.id) || undefined },
              text('summary', item.label),
              el('ul', {}, ...items(item.children, inaccessible)))
              : button(item.label, { disabled: inaccessible, 'aria-pressed': selected === item.id, onClick: select }))
        })
      }
      return el('nav', { class: 'kfl-ui-tree' + (node.type === 'menu' && node.horizontal ? ' kfl-ui-menu-inline' : ''), 'aria-label': node.label },
        el('ul', { 'data-tree': isTree ? 'true' : undefined }, ...items(node.items)))
    }
    case 'treeSelect': {
      const value = node.value ?? read() ?? node.defaultValue ?? ''
      function flatten(items: readonly Item[], prefix = '', disabled = false): N[] {
        return items.flatMap(item => {
          const label = prefix ? prefix + ' / ' + item.label : item.label
          const inaccessible = disabled || !!item.disabled
          return [option(item.id, label, inaccessible), ...flatten(item.children ?? [], label, inaccessible)]
        })
      }
      return el('label', { class: 'kfl-ui-field' }, text('span', node.label),
        el('select', { value, onChange: (event: Event) => change(node.changeAction, (event.currentTarget as HTMLSelectElement).value, node.value !== undefined) },
          option('', '请选择'), ...flatten(node.items)))
    }
    case 'cascader': {
      const chosen = node.value ?? (read() as readonly string[] | undefined) ?? node.defaultValue ?? []
      const levels: N[] = []
      let options = node.items
      for (let level = 0; options.length; level++) {
        const value = chosen[level] ?? ''
        levels.push(el('select', { key: level, value, 'aria-label': node.label + ' 第 ' + (level + 1) + ' 级',
          onChange: (event: Event) => {
            const next = (event.currentTarget as HTMLSelectElement).value
            const path = chosen.slice(0, level)
            change(node.changeAction, next ? [...path, next] : path, node.value !== undefined)
          },
        }, option('', '请选择'), ...options.map(item => option(item.id, item.label, item.disabled))))
        options = options.find(item => item.id === value && !item.disabled)?.children ?? []
      }
      return el('fieldset', { class: 'kfl-ui-choice kfl-ui-cascader' }, text('legend', node.label), ...levels)
    }
    case 'transfer': {
      const local = (read() as { values?: readonly string[]; checked?: readonly string[] } | undefined) ?? {}
      const moved = new Set(node.value ?? local.values ?? node.defaultValue ?? [])
      const checked = new Set(local.checked ?? [])
      const selected = node.options.filter(option => !option.disabled && checked.has(option.value))
      const move = (toTarget: boolean) => {
        for (const item of selected) {
          if (toTarget) moved.add(item.value)
          else moved.delete(item.value)
        }
        const values = [...moved]
        write({ values, checked: [] })
        invoke(node.changeAction, values)
      }
      const list = (target: boolean) => el('fieldset', { class: 'kfl-ui-transfer-list' },
        text('legend', target ? '已选' : '可选'),
        ...node.options.filter(item => moved.has(item.value) === target).map(item => el('label', { key: item.value },
          el('input', { type: 'checkbox', checked: checked.has(item.value), disabled: item.disabled,
            onChange: (event: Event) => {
              if ((event.currentTarget as HTMLInputElement).checked) checked.add(item.value)
              else checked.delete(item.value)
              write({ ...local, checked: [...checked] })
            } }), text('span', item.label))))
      return el('div', { class: 'kfl-ui-transfer', role: 'group', 'aria-label': node.label },
        list(false), el('div', { class: 'kfl-ui-transfer-actions' },
          button('添加', { disabled: !selected.some(item => !moved.has(item.value)), onClick: () => move(true) }),
          button('移除', { disabled: !selected.some(item => moved.has(item.value)), onClick: () => move(false) })), list(true))
    }
    case 'descriptions': {
      const columns = Math.floor(Math.min(6, Math.max(1, Number.isFinite(node.columns) ? node.columns! : 2)))
      return el('dl', { class: 'kfl-ui-descriptions', 'aria-label': node.label, style: { '--kfl-description-cols': columns } },
        ...node.items.map((item, index) => el('div', { key: index }, text('dt', item.label), el('dd', {}, content(item.content, String(index))))))
    }
    case 'list':
      return el('ul', { class: 'kfl-ui-list', 'aria-label': node.label },
        ...(node.items.length ? node.items.map(item => el('li', { key: item.id },
          text('strong', item.title), item.description ? text('p', item.description) : undefined, content(item.content, item.id)))
          : [text('li', node.emptyText ?? '暂无数据')]))
    case 'dropdown':
      return el('details', { class: 'kfl-ui-popover' }, text('summary', node.label),
        el('div', { class: 'kfl-ui-popover-content kfl-ui-dropdown' },
          ...node.items.map(item => button(item.label, { key: item.id, disabled: item.disabled,
            onClick: (event: Event) => {
              const root = (event.currentTarget as HTMLElement).closest('details')
              root?.removeAttribute('open')
              root?.querySelector('summary')?.focus()
              invoke(node.action, item.id)
            } }))))
    case 'anchor':
      return el('nav', { 'aria-label': node.label ?? '页内导航' }, el('ul', { class: 'kfl-ui-anchor' },
        ...node.items.map(item => el('li', { key: item.id }, text('a', item.label, { href: '#' + encodeURIComponent(item.id) })))))
    case 'carousel': {
      const count = node.items.length
      const chosen = Number(node.index ?? read() ?? node.defaultIndex ?? 0)
      const index = Number.isFinite(chosen) ? Math.min(Math.max(0, count - 1), Math.max(0, Math.floor(chosen))) : 0
      const item = node.items[index]
      const move = (next: number) => {
        if (!count) return
        const clamped = node.loop ? (next + count) % count : Math.min(count - 1, Math.max(0, next))
        change(node.changeAction, clamped, node.index !== undefined)
      }
      return el('section', { class: 'kfl-ui-carousel', 'aria-roledescription': '轮播', 'aria-label': node.label },
        item ? el('div', { key: item.id, class: 'kfl-ui-carousel-slide', 'aria-label': item.label }, content(item.content, item.id))
          : text('p', '暂无内容'),
        count > 1 ? el('div', { class: 'kfl-ui-carousel-controls' },
          button('上一张', { disabled: !node.loop && index === 0, onClick: () => move(index - 1) }),
          text('span', (index + 1) + ' / ' + count, { 'aria-live': 'polite' }),
          button('下一张', { disabled: !node.loop && index === count - 1, onClick: () => move(index + 1) })) : undefined)
    }
    case 'popconfirm': {
      const open = read() === true
      const dismiss = (event: Event) => {
        const panel = (event.currentTarget as HTMLElement).closest('.kfl-ui-popover-content')
        const trigger = panel?.previousElementSibling as HTMLElement | null
        write(false)
        trigger?.focus()
      }
      return el('div', { class: 'kfl-ui-popover' },
        button(node.label, { 'aria-expanded': open, 'aria-controls': id, class: 'kfl-ui-action', onClick: () => write(!open) }),
        open ? el('section', { id, class: 'kfl-ui-popover-content', 'aria-label': node.title,
          onKeyDown: (event: KeyboardEvent) => { if (event.key === 'Escape') dismiss(event) } },
          text('strong', node.title), content(node.content), el('div', { class: 'kfl-ui-confirm-actions' },
            button(node.cancelText ?? '取消', { class: 'kfl-ui-action', onClick: dismiss }),
            button(node.confirmText ?? '确认', { class: 'kfl-ui-action', onClick: (event: Event) => { dismiss(event); invoke(node.action, true) } }))) : undefined)
    }
    case 'message':
    case 'notification':
      return read() === false ? el('span', { hidden: true })
        : el('aside', { class: 'kfl-ui-notice kfl-ui-' + node.type + ' kfl-tone-' + (node.tone ?? 'info'),
          role: node.tone === 'danger' ? 'alert' : 'status' },
          el('div', {}, text('strong', node.title), content(node.content)),
          node.closable === false ? undefined : button('×', { class: 'kfl-ui-icon-button', 'aria-label': '关闭',
            onClick: () => change(node.closeAction, false) }))
    case 'checkbox': {
      const checked = node.checked ?? read() ?? node.defaultChecked ?? false
      return el('label', { class: 'kfl-ui-checkbox' },
        el('input', { type: 'checkbox', checked, disabled: node.disabled,
          'aria-checked': node.indeterminate ? 'mixed' : undefined,
          ref: (input: HTMLInputElement | null) => { if (input) input.indeterminate = !!node.indeterminate },
          onChange: (event: Event) => change(node.changeAction, (event.currentTarget as HTMLInputElement).checked, node.checked !== undefined) }),
        text('span', node.label))
    }
    case 'icon': {
      const glyphs = { check: '✓', close: '×', info: 'ⓘ', warning: '!', add: '+', remove: '−',
        left: '←', right: '→', up: '↑', down: '↓', more: '…' }
      return text('span', glyphs[node.name], { class: 'kfl-ui-icon', role: node.label ? 'img' : undefined,
        'aria-label': node.label, 'aria-hidden': node.label ? undefined : 'true',
        style: { fontSize: Number.isFinite(node.size) ? Math.max(10, node.size!) + 'px' : undefined } })
    }
    case 'htmlPreview':
      return el('iframe', { class: 'kfl-ui-html-preview', title: node.title, sandbox: '', srcDoc: node.html,
        style: { height: (Number.isFinite(node.height) ? Math.max(48, node.height!) : 160) + 'px' } })
    case 'affix':
      return el('div', { class: 'kfl-ui-affix', style: { top: (Number.isFinite(node.offset) ? node.offset : 0) + 'px' } }, content(node.children))
    case 'backtop':
      return button(node.label ?? '返回顶部', { class: 'kfl-ui-action',
        onClick: () => {
          const target = node.targetId ? document.getElementById(node.targetId) : window
          target?.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
        } })
    case 'scrollbar':
      return el('div', { class: 'kfl-ui-scrollbar', role: 'region', 'aria-label': node.label, tabindex: 0,
        style: { maxHeight: (Number.isFinite(node.height) ? Math.max(48, node.height!) : 180) + 'px' } }, content(node.children))
    case 'watermark': {
      const opacity = Number.isFinite(node.opacity) ? Math.min(1, Math.max(0, node.opacity!)) : 0.16
      return el('div', { class: 'kfl-ui-watermark' }, content(node.children),
        el('div', { class: 'kfl-ui-watermark-layer', 'aria-hidden': 'true', style: { opacity } },
          ...Array.from({ length: 24 }, (_, index) => text('span', node.text, { key: index }))))
    }
    case 'splitter': {
      const min = Number.isFinite(node.min) ? Math.min(100, Math.max(0, node.min!)) : 15
      const max = Number.isFinite(node.max) ? Math.min(100, Math.max(min, node.max!)) : 85
      const size = Math.min(max, Math.max(min, node.value ?? (read() as number | undefined) ?? node.defaultValue ?? 50))
      return el('div', { class: 'kfl-ui-splitter' }, el('label', {},
        text('span', node.label + ' · ' + size + '%'),
        el('input', { type: 'range', min, max, value: size,
          onInput: (event: Event) => change(node.changeAction, (event.currentTarget as HTMLInputElement).valueAsNumber, node.value !== undefined) })),
      el('div', { class: 'kfl-ui-splitter-panes' + (node.vertical ? ' kfl-ui-splitter-vertical' : ''), style: { '--kfl-split': size + 'fr', '--kfl-split-other': 100 - size + 'fr' } },
        el('div', {}, content(node.first, 'first')), el('div', {}, content(node.second, 'second'))))
    }
    case 'calendar': {
      const local = (read() as { value?: string; month?: string } | undefined) ?? {}
      const chosen = node.value ?? local.value ?? node.defaultValue
      const date = calendarDate(local.month) ?? calendarDate(chosen) ?? new Date()
      const heading = date.toISOString().slice(0, 7)
      const first = new Date(heading + '-01T00:00:00Z')
      const last = new Date(first)
      last.setUTCMonth(first.getUTCMonth() + 1, 0)
      const count = last.getUTCDate()
      const weekday = (first.getUTCDay() + 6) % 7
      const move = (adjust: number) => {
        const next = new Date(first)
        next.setUTCMonth(next.getUTCMonth() + adjust)
        const year = next.getUTCFullYear()
        if (year >= 1 && year <= 9999) write({ ...local, month: next.toISOString().slice(0, 10) })
      }
      const days = Array.from({ length: Math.ceil((weekday + count) / 7) * 7 }, (_, index) => {
        const day = index - weekday + 1
        if (day < 1 || day > count) return el('span', { key: index, 'aria-hidden': 'true' })
        const value = heading + '-' + String(day).padStart(2, '0')
        return button(String(day), { key: index, 'aria-label': value, 'aria-pressed': chosen === value,
          disabled: (node.min !== undefined && value < node.min) || (node.max !== undefined && value > node.max),
          onClick: () => {
            if (node.value === undefined) write({ ...local, value })
            invoke(node.changeAction, value)
          } })
      })
      return el('section', { class: 'kfl-ui-calendar', 'aria-label': node.label },
        el('div', { class: 'kfl-ui-calendar-heading' }, button('上个月', { onClick: () => move(-1) }),
          text('strong', heading, { 'aria-live': 'polite' }), button('下个月', { onClick: () => move(1) })),
        el('div', { class: 'kfl-ui-calendar-days' },
          ...['一', '二', '三', '四', '五', '六', '日'].map(label => text('span', label, { key: label })), ...days))
    }
  }
}
