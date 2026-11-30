import type { SchemaAppearance, SchemaContent } from './schema'
import { renderAdvanced } from './advanced'
import type { AdvancedNode } from './advanced'

type Tone = 'neutral' | 'info' | 'success' | 'warning' | 'danger'
type Option = { value: string; label: string; disabled?: boolean }

interface Node<T extends string> { type: T; key?: string; anchorId?: string; appearance?: SchemaAppearance; propsFrom?: Readonly<Record<string, string>> }

export type NativeNode = AdvancedNode
  | (Node<'typography'> & { text: string; as?: 'p' | 'h2' | 'h3' | 'strong' | 'small' | 'code'; tone?: Tone })
  | (Node<'link'> & { href: string; label: string; newTab?: boolean; underline?: boolean })
  | (Node<'divider'> & { label?: string; align?: 'start' | 'center' | 'end' })
  | (Node<'flex'> & { children: readonly SchemaContent[]; gap?: number; direction?: 'row' | 'column'; wrap?: boolean; justify?: 'start' | 'center' | 'end' | 'between'; align?: 'start' | 'center' | 'end' | 'stretch' })
  | (Node<'grid'> & { children: readonly SchemaContent[]; minWidth?: number; gap?: number })
  | (Node<'card'> & { title?: string; subtitle?: string; children: SchemaContent; footer?: SchemaContent; bordered?: boolean })
  | (Node<'avatar'> & { name: string; src?: string; size?: number; shape?: 'circle' | 'square' })
  | (Node<'badge'> & { value?: string | number; max?: number; dot?: boolean; tone?: Tone; label?: string; children?: SchemaContent })
  | (Node<'tag'> & { label: string; tone?: Tone; closable?: boolean; closeAction?: string })
  | (Node<'alert'> & { title: string; children?: SchemaContent; tone?: Tone; closable?: boolean; closeAction?: string })
  | (Node<'empty'> & { title?: string; description?: string; children?: SchemaContent })
  | (Node<'result'> & { title: string; description?: string; tone?: Tone; children?: SchemaContent })
  | (Node<'progress'> & { value: number; max?: number; label?: string; tone?: Tone; showValue?: boolean })
  | (Node<'spinner'> & { label?: string; size?: number })
  | (Node<'skeleton'> & { lines?: number; label?: string; avatar?: boolean })
  | (Node<'statistic'> & { label: string; value: string | number; precision?: number; prefix?: string; suffix?: string })
  | (Node<'breadcrumb'> & { items: readonly { label: string; href?: string }[]; separator?: string; label?: string })
  | (Node<'steps'> & { items: readonly { label: string; description?: string; disabled?: boolean }[]; current?: number; action?: string; vertical?: boolean })
  | (Node<'timeline'> & { items: readonly { title: string; time?: string; tone?: Tone; content?: SchemaContent }[]; reverse?: boolean })
  | (Node<'collapse'> & { items: readonly { id: string; label: string; content: SchemaContent; disabled?: boolean }[]; defaultOpen?: readonly string[]; accordion?: boolean; changeAction?: string })
  | (Node<'pagination'> & { total: number; pageSize?: number; defaultPage?: number; page?: number; changeAction?: string })
  | (Node<'switch'> & { label: string; checked?: boolean; defaultChecked?: boolean; disabled?: boolean; changeAction?: string })
  | (Node<'segmented'> & { label: string; options: readonly Option[]; defaultValue?: string; value?: string; changeAction?: string })
  | (Node<'slider'> & { label: string; min?: number; max?: number; step?: number; defaultValue?: number; value?: number; disabled?: boolean; changeAction?: string })
  | (Node<'input'> & { label: string; value?: string; defaultValue?: string; inputType?: 'text' | 'email' | 'password' | 'search' | 'tel' | 'url'; placeholder?: string; maxLength?: number; disabled?: boolean; changeAction?: string })
  | (Node<'textarea'> & { label: string; value?: string; defaultValue?: string; placeholder?: string; rows?: number; maxLength?: number; disabled?: boolean; changeAction?: string })
  | (Node<'inputNumber'> & { label: string; value?: number | ''; defaultValue?: number | ''; min?: number; max?: number; step?: number; disabled?: boolean; changeAction?: string })
  | (Node<'select'> & { label: string; options: readonly Option[]; value?: string | readonly string[]; defaultValue?: string | readonly string[]; multiple?: boolean; disabled?: boolean; changeAction?: string })
  | (Node<'checkboxGroup'> & { label: string; options: readonly Option[]; value?: readonly string[]; defaultValue?: readonly string[]; changeAction?: string })
  | (Node<'datePicker' | 'timePicker' | 'dateTimePicker' | 'colorPicker'> & { label: string; value?: string; defaultValue?: string; min?: string; max?: string; disabled?: boolean; changeAction?: string })
  | (Node<'autocomplete'> & { label: string; options: readonly Option[]; value?: string; defaultValue?: string; placeholder?: string; disabled?: boolean; changeAction?: string })
  | (Node<'rate'> & { label: string; max?: number; value?: number; defaultValue?: number; disabled?: boolean; changeAction?: string })
  | (Node<'upload'> & { label: string; accept?: string; multiple?: boolean; disabled?: boolean; changeAction?: string })
  | (Node<'tooltip'> & { text: string; children: SchemaContent })
  | (Node<'popover'> & { label: string; title?: string; children: SchemaContent })
  | (Node<'radioGroup'> & { label: string; options: readonly Option[]; value?: string; defaultValue?: string; changeAction?: string })

export interface Runtime<N> {
  element: (tag: string, props: Record<string, unknown>, ...children: N[]) => N
  content: (value: SchemaContent | undefined, part?: string) => N | undefined
  read: () => unknown
  write: (value: unknown) => void
  invoke: (action: string | undefined, value: unknown) => unknown
  id: string
}

const px = (value: number | undefined, fallback: number, limit = 800) =>
  Math.min(limit, Number.isFinite(value) ? Math.max(0, value!) : fallback) + 'px'
const bounded = (value: number | undefined, fallback: number, min: number, max: number) =>
  Number.isFinite(value) ? Math.min(max, Math.max(min, value!)) : fallback

function safeHref(url: string | undefined) {
  if (!url) return undefined
  const trimmed = url.trim().replace(/[\u0000-\u0020]/g, '')
  const protocol = /^([a-z][a-z\d+.-]*):/i.exec(trimmed)?.[1]?.toLowerCase()
  return protocol && !['https', 'http', 'mailto', 'tel'].includes(protocol) ? undefined : url
}

export function renderNative<N>(node: NativeNode, runtime: Runtime<N>): N {
  const { element, content, read, write, invoke, id } = runtime
  const el = (tag: string, props: Record<string, unknown>, ...children: (N | undefined)[]) =>
    element(tag, props, ...children.filter((child): child is N => child !== undefined))
  const text = (tag: string, value: string | number, props: Record<string, unknown> = {}) =>
    el(tag, { ...props, children: String(value) })
  const tone = (value: Tone = 'neutral') => 'kfl-tone-' + value
  const change = (action: string | undefined, value: unknown, controlled = false) => {
    if (!controlled) write(value)
    invoke(action, value)
  }
  const close = (action: string | undefined) => text('button', '×', {
    type: 'button', class: 'kfl-ui-icon-button', 'aria-label': '关闭', onClick: () => change(action, false),
  })

  switch (node.type) {
    case 'typography':
      return text(node.as ?? 'p', node.text, { class: 'kfl-ui-text ' + tone(node.tone) })
    case 'link':
      return text('a', node.label, {
        class: 'kfl-ui-link' + (node.underline === false ? ' kfl-ui-link-plain' : ''), href: safeHref(node.href),
        target: node.newTab ? '_blank' : undefined, rel: node.newTab ? 'noopener noreferrer' : undefined,
      })
    case 'divider':
      return el('div', { class: 'kfl-ui-divider kfl-ui-divider-' + (node.align ?? 'center'), role: 'separator', 'aria-label': node.label },
        node.label ? text('span', node.label) : undefined)
    case 'flex':
      return el('div', { class: 'kfl-ui-flex', style: {
        gap: px(node.gap, 12), flexDirection: node.direction ?? 'row', flexWrap: node.wrap ? 'wrap' : 'nowrap',
        justifyContent: node.justify === 'between' ? 'space-between' : node.justify, alignItems: node.align,
      } }, ...node.children.map((child, index) => el('div', { key: index }, content(child, String(index)))))
    case 'grid':
      return el('div', { class: 'kfl-ui-grid', style: { gap: px(node.gap, 16), '--kfl-grid-min': px(node.minWidth, 220) } },
        ...node.children.map((child, index) => el('div', { key: index }, content(child, String(index)))))
    case 'card':
      return el('article', { class: 'kfl-ui-card' + (node.bordered === false ? ' kfl-ui-card-flat' : '') },
        node.title || node.subtitle ? el('header', {},
          node.title ? text('h3', node.title) : undefined, node.subtitle ? text('p', node.subtitle) : undefined) : undefined,
        el('div', { class: 'kfl-ui-card-content' }, content(node.children)),
        node.footer !== undefined ? el('footer', {}, content(node.footer, 'footer')) : undefined)
    case 'avatar': {
      const source = safeHref(node.src)
      return el('span', { class: 'kfl-ui-avatar kfl-ui-avatar-' + (node.shape ?? 'circle'),
        role: 'img', 'aria-label': node.name, style: { '--kfl-avatar-size': px(node.size, 40, 160) } },
        text('span', Array.from(node.name.trim()).slice(0, 2).join(''), { 'aria-hidden': 'true' }),
        source && read() !== source ? el('img', { src: source, alt: '', onError: () => write(source) }) : undefined)
    }
    case 'badge': {
      const value = typeof node.value === 'number' && node.max !== undefined && node.value > node.max ? node.max + '+' : node.value
      return el('div', { class: 'kfl-ui-badge-wrap' }, content(node.children),
        node.dot || value !== undefined ? text('span', node.dot ? '' : value!, {
          class: 'kfl-ui-badge ' + tone(node.tone ?? 'danger') + (node.dot ? ' kfl-ui-badge-dot' : ''),
          role: 'status', 'aria-label': node.label,
        }) : undefined)
    }
    case 'tag':
    case 'alert': {
      const isTag = node.type === 'tag'
      if (read() === false) return el('span', { hidden: true })
      return el(isTag ? 'span' : 'aside', { class: (isTag ? 'kfl-ui-tag ' : 'kfl-ui-alert ') + tone(node.tone),
        role: isTag ? undefined : node.tone === 'danger' ? 'alert' : 'status' },
      isTag ? text('span', node.label) : el('div', {}, text('strong', node.title), content(node.children)),
      node.closable ? close(node.closeAction) : undefined)
    }
    case 'empty':
    case 'result':
      return el('section', { class: 'kfl-ui-result ' + tone(node.type === 'empty' ? 'neutral' : node.tone) },
        text('h3', node.title ?? '暂无内容'),
        node.description ? text('p', node.description) : undefined, content(node.children))
    case 'progress': {
      const max = bounded(node.max, 100, 1, Number.MAX_SAFE_INTEGER)
      const value = bounded(node.value, 0, 0, max)
      return el('div', { class: 'kfl-ui-progress ' + tone(node.tone ?? 'info') },
        el('progress', { value, max, 'aria-label': node.label ?? '进度' }),
        node.showValue === false ? undefined : text('span', Math.round(value / max * 100) + '%'))
    }
    case 'spinner':
      return el('span', { class: 'kfl-ui-spinner', role: 'status' },
        el('span', { class: 'kfl-ui-spinner-ring', 'aria-hidden': 'true', style: { '--kfl-spinner-size': px(node.size, 18, 80) } }),
        text('span', node.label ?? '加载中'))
    case 'skeleton':
      return el('div', { class: 'kfl-ui-skeleton', role: 'status', 'aria-label': node.label ?? '内容加载中', 'aria-busy': true },
        node.avatar ? el('span', { class: 'kfl-ui-skeleton-avatar' }) : undefined,
        el('div', { class: 'kfl-ui-skeleton-lines', 'aria-hidden': 'true' },
          ...Array.from({ length: Math.floor(bounded(node.lines, 3, 1, 12)) }, (_, index) =>
            el('span', { key: index, style: { inlineSize: [100, 76, 90][index % 3] + '%' } }))))
    case 'statistic': {
      const formatted = typeof node.value === 'number' && node.precision !== undefined
        ? node.value.toFixed(Math.floor(bounded(node.precision, 0, 0, 20))) : String(node.value)
      return el('dl', { class: 'kfl-ui-statistic' }, text('dt', node.label),
        text('dd', (node.prefix ?? '') + formatted + (node.suffix ?? '')))
    }
    case 'breadcrumb':
      return el('nav', { 'aria-label': node.label ?? '面包屑' }, el('ol', { class: 'kfl-ui-breadcrumb' },
        ...node.items.map((item, index) => {
          const current = index === node.items.length - 1
          return el('li', { key: index },
            index ? text('span', node.separator ?? '/', { 'aria-hidden': 'true' }) : undefined,
            current || !item.href ? text('span', item.label, { 'aria-current': current ? 'page' : undefined })
              : text('a', item.label, { href: safeHref(item.href) }))
        })))
    case 'steps': {
      const current = bounded(node.current, Number(read() ?? 0), 0, Math.max(0, node.items.length - 1))
      return el('ol', { class: 'kfl-ui-steps' + (node.vertical ? ' kfl-ui-steps-vertical' : '') },
        ...node.items.map((item, index) => el('li', { key: index, 'aria-current': index === current ? 'step' : undefined, 'data-status': index < current ? 'done' : undefined },
          text('span', index + 1, { class: 'kfl-ui-step-number', 'aria-hidden': 'true' }),
          el('div', {}, node.action ? text('button', item.label, { type: 'button', class: 'kfl-ui-icon-button', disabled: item.disabled,
            onClick: () => change(node.action, index, node.current !== undefined) }) : text('strong', item.label),
          item.description ? text('p', item.description) : undefined))))
    }
    case 'timeline': {
      const items = node.reverse ? [...node.items].reverse() : node.items
      return el('ol', { class: 'kfl-ui-timeline' }, ...items.map((item, index) =>
        el('li', { key: index, class: tone(item.tone ?? 'info') }, text('strong', item.title),
          item.time ? text('span', item.time, { class: 'kfl-ui-timestamp' }) : undefined, content(item.content, String(index)))))
    }
    case 'collapse': {
      const open = (read() as readonly string[] | undefined) ?? node.defaultOpen ?? []
      return el('div', { class: 'kfl-ui-collapse' }, ...node.items.map(item => {
        const expanded = open.includes(item.id)
        return el('section', { key: item.id },
          text('button', item.label, {
            type: 'button', disabled: item.disabled, 'aria-expanded': expanded, 'aria-controls': id + '-' + item.id,
            onClick: () => change(node.changeAction, expanded ? open.filter(value => value !== item.id) :
              node.accordion ? [item.id] : [...open, item.id]),
          }),
          el('div', { id: id + '-' + item.id, hidden: !expanded, class: 'kfl-ui-collapse-panel' }, content(item.content, item.id)))
      }))
    }
    case 'pagination': {
      const total = bounded(node.total, 0, 0, Number.MAX_SAFE_INTEGER)
      const size = Math.floor(bounded(node.pageSize, 10, 1, Number.MAX_SAFE_INTEGER))
      const pages = Math.max(1, Math.ceil(total / size))
      const page = Math.floor(bounded(node.page ?? (read() as number | undefined) ?? node.defaultPage, 1, 1, pages))
      const move = (next: number) => change(node.changeAction, next, node.page !== undefined)
      return el('nav', { class: 'kfl-ui-pagination', 'aria-label': '分页' },
        text('button', '上一页', { type: 'button', disabled: page === 1, onClick: () => move(page - 1) }),
        text('span', page + ' / ' + pages, { 'aria-live': 'polite' }),
        text('button', '下一页', { type: 'button', disabled: page === pages, onClick: () => move(page + 1) }))
    }
    case 'switch': {
      const checked = node.checked ?? (read() as boolean | undefined) ?? node.defaultChecked ?? false
      return el('button', { type: 'button', role: 'switch', class: 'kfl-ui-switch', 'aria-checked': checked,
        disabled: node.disabled, onClick: () => change(node.changeAction, !checked, node.checked !== undefined) },
        el('span', { class: 'kfl-ui-switch-track', 'aria-hidden': 'true' }), text('span', node.label))
    }
    case 'segmented':
    case 'radioGroup': {
      const value = node.value ?? (read() as string | undefined) ?? node.defaultValue ?? node.options.find(option => !option.disabled)?.value
      return el('fieldset', { class: 'kfl-ui-choice kfl-ui-' + node.type }, text('legend', node.label),
        ...node.options.map(option => el('label', { key: option.value },
          el('input', { type: 'radio', name: id, value: option.value, checked: value === option.value, disabled: option.disabled,
            onChange: () => change(node.changeAction, option.value, node.value !== undefined) }),
          text('span', option.label))))
    }
    case 'input':
    case 'textarea':
    case 'autocomplete':
    case 'inputNumber':
    case 'datePicker':
    case 'dateTimePicker':
    case 'timePicker':
    case 'colorPicker': {
      const isNumber = node.type === 'inputNumber'
      const type = node.type === 'datePicker' ? 'date' : node.type === 'timePicker' ? 'time'
        : node.type === 'dateTimePicker' ? 'datetime-local' : node.type === 'colorPicker' ? 'color'
          : isNumber ? 'number' : node.type === 'input' ? node.inputType ?? 'text' : 'text'
      const value = node.value ?? read() ?? node.defaultValue ?? (type === 'color' ? '#216e53' : '')
      const update = (event: Event) => {
        const input = event.currentTarget as HTMLInputElement
        const next = isNumber && input.value !== '' ? input.valueAsNumber : input.value
        change(node.changeAction, next, node.value !== undefined)
      }
      const inputAttrs = {
        id, disabled: node.disabled, value, onInput: update,
        placeholder: 'placeholder' in node ? node.placeholder : undefined,
        maxlength: 'maxLength' in node ? node.maxLength : undefined,
        min: 'min' in node ? node.min : undefined, max: 'max' in node ? node.max : undefined,
        step: isNumber ? node.step ?? 'any' : undefined,
      }
      const input = node.type === 'textarea' ? el('textarea', { ...inputAttrs, rows: node.rows ?? 3 })
        : el('input', { ...inputAttrs, type, list: node.type === 'autocomplete' ? id + '-options' : undefined })
      return el('div', { class: 'kfl-ui-field' }, text('label', node.label, { for: id }), input,
        node.type === 'autocomplete' ? el('datalist', { id: id + '-options' },
          ...node.options.filter(option => !option.disabled).map(option =>
            text('option', option.label, { key: option.value, value: option.value }))) : undefined)
    }
    case 'select': {
      const value = node.value ?? read() ?? node.defaultValue ?? (node.multiple ? [] : '')
      return el('label', { class: 'kfl-ui-field' }, text('span', node.label),
        el('select', { value, multiple: node.multiple, disabled: node.disabled,
          onChange: (event: Event) => {
            const input = event.currentTarget as HTMLSelectElement
            const next = node.multiple ? Array.from(input.selectedOptions, option => option.value) : input.value
            change(node.changeAction, next, node.value !== undefined)
          } },
        node.multiple ? undefined : text('option', '请选择', { value: '' }),
        ...node.options.map(option => text('option', option.label, { key: option.value, value: option.value, disabled: option.disabled }))))
    }
    case 'checkboxGroup': {
      const values = node.value ?? (read() as readonly string[] | undefined) ?? node.defaultValue ?? []
      return el('fieldset', { class: 'kfl-ui-choice' }, text('legend', node.label),
        ...node.options.map(option => el('label', { key: option.value },
          el('input', { type: 'checkbox', checked: values.includes(option.value), disabled: option.disabled,
            onChange: (event: Event) => change(node.changeAction, (event.currentTarget as HTMLInputElement).checked
              ? [...values, option.value] : values.filter(value => value !== option.value), node.value !== undefined) }),
          text('span', option.label))))
    }
    case 'rate': {
      const max = Math.floor(bounded(node.max, 5, 1, 10))
      const value = Math.floor(bounded(node.value ?? (read() as number | undefined) ?? node.defaultValue, 0, 0, max))
      return el('fieldset', { class: 'kfl-ui-choice kfl-ui-rate' }, text('legend', node.label),
        ...Array.from({ length: max }, (_, index) => el('label', { key: index },
          el('input', { type: 'radio', name: id, 'aria-label': (index + 1) + ' 星', checked: index + 1 === value, disabled: node.disabled,
            onChange: () => change(node.changeAction, index + 1, node.value !== undefined) }),
          text('span', '★', { 'aria-hidden': 'true', 'data-filled': index < value ? 'true' : undefined }))))
    }
    case 'upload': {
      const names = (read() as readonly string[] | undefined) ?? []
      return el('label', { class: 'kfl-ui-field' }, text('span', node.label),
        el('input', { type: 'file', accept: node.accept, multiple: node.multiple, disabled: node.disabled,
          onChange: (event: Event) => {
            const files = Array.from((event.currentTarget as HTMLInputElement).files ?? [])
            write(files.map(file => file.name))
            invoke(node.changeAction, files)
          } }),
        names.length ? el('ul', { class: 'kfl-ui-file-list', 'aria-live': 'polite' },
          ...names.map((name, index) => text('li', name, { key: index }))) : undefined)
    }
    case 'tooltip':
      return el('div', { class: 'kfl-ui-tooltip', tabindex: 0, 'aria-describedby': id },
        content(node.children), text('span', node.text, { id, role: 'tooltip' }))
    case 'popover':
      return el('details', { class: 'kfl-ui-popover' }, text('summary', node.label),
        el('div', { class: 'kfl-ui-popover-content' }, node.title ? text('strong', node.title) : undefined, content(node.children)))
    case 'slider': {
      const min = Number.isFinite(node.min) ? node.min! : 0
      const max = Math.max(min, Number.isFinite(node.max) ? node.max! : 100)
      const value = bounded(node.value ?? (read() as number | undefined) ?? node.defaultValue, min, min, max)
      return el('label', { class: 'kfl-ui-slider' }, text('span', node.label), text('output', value),
        el('input', { type: 'range', min, max, value, step: node.step && node.step > 0 ? node.step : 1, disabled: node.disabled,
          onInput: (event: Event) => change(node.changeAction, (event.currentTarget as HTMLInputElement).valueAsNumber, node.value !== undefined) }))
    }
    default: return renderAdvanced(node, runtime)
  }
}
