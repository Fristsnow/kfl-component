import type { SchemaContent } from '../schema'

export type Tone = 'neutral' | 'info' | 'success' | 'warning' | 'danger'

export interface Option { value: string; label: string; disabled?: boolean }

export interface TreeItem { id: string; label: string; disabled?: boolean; icon?: string; children?: readonly TreeItem[] }

export interface SchemaNodeBase<T extends string> { type: T; key?: string; className?: string }
export interface NativeSchemaNodeBase<T extends string> extends SchemaNodeBase<T> { anchorId?: string; propsFrom?: Readonly<Record<string, string>> }

export interface NativeRuntime<N> {
  element: (tag: string, props: Record<string, unknown>, ...children: N[]) => N
  content: (value: SchemaContent | undefined, part?: string) => N | undefined
  read: () => unknown
  write: (value: unknown) => void
  invoke: (action: string | undefined, value: unknown) => unknown
  id: string
}

export const px = (value: number | undefined, fallback: number, limit = 800) =>
  Math.min(limit, Number.isFinite(value) ? Math.max(0, value!) : fallback) + 'px'

export const bounded = (value: number | undefined, fallback: number, min: number, max: number) =>
  Number.isFinite(value) ? Math.min(max, Math.max(min, value!)) : fallback

export function safeHref(url: string | undefined) {
  if (!url) return undefined
  const trimmed = url.trim().replace(/[\u0000-\u0020]/g, '')
  const protocol = /^([a-z][a-z\d+.-]*):/i.exec(trimmed)?.[1]?.toLowerCase()
  return protocol && !['https', 'http', 'mailto', 'tel'].includes(protocol) ? undefined : url
}

export function nativeHelpers<N>({ element, content, read, write, invoke, id }: NativeRuntime<N>) {
  const el = (tag: string, attrs: Record<string, unknown>, ...children: (N | undefined)[]) =>
    element(tag, attrs, ...children.filter((child): child is N => child !== undefined))
  const text = (tag: string, value: string | number, attrs: Record<string, unknown> = {}) => el(tag, { ...attrs, children: String(value) })
  const button = (label: string, attrs: Record<string, unknown>) => text('button', label, { type: 'button', ...attrs })
  const option = (value: string, label: string, disabled?: boolean) => text('option', label, { key: value, value, disabled })
  const tone = (value: Tone = 'neutral') => 'kfl-tone-' + value
  const change = (action: string | undefined, value: unknown, controlled = false) => {
    if (!controlled) write(value)
    invoke(action, value)
  }
  const close = (action: string | undefined) => text('button', '×', {
    type: 'button', class: 'kfl-ui-icon-button', 'aria-label': '关闭', onClick: () => change(action, false),
  })
  return { el, text, button, option, tone, change, close, content, read, write, invoke, id }
}
