import type { SchemaNodeBase } from '../../shared/native'
import type { SchemaContent } from '../../schema'

export type OverlaySchemaConfig = SchemaNodeBase<'overlay'> & {
  title: string
  titleFrom?: string
  variant?: 'dialog' | 'drawer'
  open?: boolean
  openFrom?: string
  changeAction: string
  closeOnBackdrop?: boolean
  children?: SchemaContent
  footer?: SchemaContent
}
