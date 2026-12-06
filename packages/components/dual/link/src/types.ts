import type { NativeSchemaNodeBase } from '../../shared/native'

export type LinkConfig = NativeSchemaNodeBase<'link'> & { href: string; label: string; newTab?: boolean; underline?: boolean }
