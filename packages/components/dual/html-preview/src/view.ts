import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { HtmlPreviewConfig } from './types'

export function renderHtmlPreview<N>(node: HtmlPreviewConfig, runtime: NativeRuntime<N>): N {
  const { el } = nativeHelpers(runtime)
  return el('iframe', { class: 'kfl-ui-html-preview', title: node.title, sandbox: '', srcDoc: node.html,
          style: { height: (Number.isFinite(node.height) ? Math.max(48, node.height!) : 160) + 'px' } })
}
