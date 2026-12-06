import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { UploadConfig } from './types'

export function renderUpload<N>(node: UploadConfig, runtime: NativeRuntime<N>): N {
  const { read, el, text, write, invoke } = nativeHelpers(runtime)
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
