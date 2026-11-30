import { nativeHelpers } from '../../shared/native'
import type { NativeRuntime } from '../../shared/native'
import type { TypographyConfig } from './types'

export function renderTypography<N>(node: TypographyConfig, runtime: NativeRuntime<N>): N {
  const { text, tone } = nativeHelpers(runtime)
  return text(node.as ?? 'p', node.text, { class: 'kfl-ui-text ' + tone(node.tone) })
}
