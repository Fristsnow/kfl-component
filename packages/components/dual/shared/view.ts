export interface View<N> {
  el: (tag: string, props: Record<string, unknown> | null, ...children: unknown[]) => N
  state: <T>(initial: T) => [() => T, (value: T) => void]
  ref: <T>(initial: T) => { current: T }
  id: () => string
  afterRender: (callback: () => void) => void
  onDispose: (callback: () => void) => void
}

export const joinClassNames = (base: string, marker?: string) => marker ? base + ' ' + marker : base
