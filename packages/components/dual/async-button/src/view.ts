import { joinClassNames } from '../../shared/view'
import type { View } from '../../shared/view'
import type { AsyncButtonProps } from './types'

export function createAsyncButtonView<N>({ ref, state, el }: View<N>) {
  const running = ref(false)
  const [pending, setPending] = state(false)
  const [failed, setFailed] = state(false)
  return ({ action, children, disabled, onError, className, pendingText = '处理中…', errorText = '操作失败，请重试' }: AsyncButtonProps<N>) =>
    el('span', { 'data-kfl-component': 'asyncButton', class: joinClassNames('kfl-dual-async', className) },
      el('button', {
        type: 'button', class: 'kfl-dual-button', disabled: disabled || pending(), 'aria-busy': pending(),
        onClick: async () => {
          if (disabled || running.current) return
          running.current = true
          setPending(true)
          setFailed(false)
          try {
            await action()
          } catch (error) {
            setFailed(true)
            onError?.(error)
          } finally {
            running.current = false
            setPending(false)
          }
        },
      }, pending() ? pendingText : children ?? '执行'),
      failed() && el('span', { class: 'kfl-dual-error', role: 'alert' }, errorText))
}
