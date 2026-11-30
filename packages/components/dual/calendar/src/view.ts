import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { CalendarConfig } from './types'

function calendarDate(value: string | undefined): Date | undefined {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined
  const date = new Date(value + 'T00:00:00Z')
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value ? date : undefined
}

export function renderCalendar<N>(node: CalendarConfig, runtime: NativeRuntime<N>): N {
  const { read, write, el, button, invoke, text } = nativeHelpers(runtime)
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
