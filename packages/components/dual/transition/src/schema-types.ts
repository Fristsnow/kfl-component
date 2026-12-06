import type { SchemaNodeBase } from '../../shared/native'
import type { SchemaContent } from '../../schema'
import type { TransitionProps } from './types'

export type TransitionSchemaConfig = SchemaNodeBase<'transition'> & Pick<TransitionProps<never>, 'effect' | 'duration'> & { show?: boolean; showFrom?: string; children: SchemaContent }
