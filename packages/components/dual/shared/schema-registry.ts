import type { NativeRuntime } from './native'
import { renderMedia } from '../media'
import type { MediaConfig } from '../media'
import { renderTypography } from '../typography'
import type { TypographyConfig } from '../typography'
import { renderLink } from '../link'
import type { LinkConfig } from '../link'
import { renderDivider } from '../divider'
import type { DividerConfig } from '../divider'
import { renderFlex } from '../flex'
import type { FlexConfig } from '../flex'
import { renderGrid } from '../grid'
import type { GridConfig } from '../grid'
import { renderCard } from '../card'
import type { CardConfig } from '../card'
import { renderAvatar } from '../avatar'
import type { AvatarConfig } from '../avatar'
import { renderBadge } from '../badge'
import type { BadgeConfig } from '../badge'
import { renderTag } from '../tag'
import type { TagConfig } from '../tag'
import { renderAlert } from '../alert'
import type { AlertConfig } from '../alert'
import { renderEmpty } from '../empty'
import type { EmptyConfig } from '../empty'
import { renderResult } from '../result'
import type { ResultConfig } from '../result'
import { renderProgress } from '../progress'
import type { ProgressConfig } from '../progress'
import { renderSpinner } from '../spinner'
import type { SpinnerConfig } from '../spinner'
import { renderSkeleton } from '../skeleton'
import type { SkeletonConfig } from '../skeleton'
import { renderStatistic } from '../statistic'
import type { StatisticConfig } from '../statistic'
import { renderBreadcrumb } from '../breadcrumb'
import type { BreadcrumbConfig } from '../breadcrumb'
import { renderSteps } from '../steps'
import type { StepsConfig } from '../steps'
import { renderTimeline } from '../timeline'
import type { TimelineConfig } from '../timeline'
import { renderCollapse } from '../collapse'
import type { CollapseConfig } from '../collapse'
import { renderPagination } from '../pagination'
import type { PaginationConfig } from '../pagination'
import { renderSwitch } from '../switch'
import type { SwitchConfig } from '../switch'
import { renderSegmented } from '../segmented'
import type { SegmentedConfig } from '../segmented'
import { renderSlider } from '../slider'
import type { SliderConfig } from '../slider'
import { renderInput } from '../input'
import type { InputConfig } from '../input'
import { renderTextarea } from '../textarea'
import type { TextareaConfig } from '../textarea'
import { renderInputNumber } from '../input-number'
import type { InputNumberConfig } from '../input-number'
import { renderSelect } from '../select'
import type { SelectConfig } from '../select'
import { renderCheckboxGroup } from '../checkbox-group'
import type { CheckboxGroupConfig } from '../checkbox-group'
import { renderDatePicker } from '../date-picker'
import type { DatePickerConfig } from '../date-picker'
import { renderTimePicker } from '../time-picker'
import type { TimePickerConfig } from '../time-picker'
import { renderDateTimePicker } from '../date-time-picker'
import type { DateTimePickerConfig } from '../date-time-picker'
import { renderColorPicker } from '../color-picker'
import type { ColorPickerConfig } from '../color-picker'
import { renderAutocomplete } from '../autocomplete'
import type { AutocompleteConfig } from '../autocomplete'
import { renderRate } from '../rate'
import type { RateConfig } from '../rate'
import { renderUpload } from '../upload'
import type { UploadConfig } from '../upload'
import { renderTooltip } from '../tooltip'
import type { TooltipConfig } from '../tooltip'
import { renderPopover } from '../popover'
import type { PopoverConfig } from '../popover'
import { renderRadioGroup } from '../radio-group'
import type { RadioGroupConfig } from '../radio-group'
import { renderTree } from '../tree'
import type { TreeConfig } from '../tree'
import { renderTreeSelect } from '../tree-select'
import type { TreeSelectConfig } from '../tree-select'
import { renderCascader } from '../cascader'
import type { CascaderConfig } from '../cascader'
import { renderTransfer } from '../transfer'
import type { TransferConfig } from '../transfer'
import { renderDescriptions } from '../descriptions'
import type { DescriptionsConfig } from '../descriptions'
import { renderList } from '../list'
import type { ListConfig } from '../list'
import { renderMenu } from '../menu'
import type { MenuConfig } from '../menu'
import { renderDropdown } from '../dropdown'
import type { DropdownConfig } from '../dropdown'
import { renderAnchor } from '../anchor'
import type { AnchorConfig } from '../anchor'
import { renderCarousel } from '../carousel'
import type { CarouselConfig } from '../carousel'
import { renderPopconfirm } from '../popconfirm'
import type { PopconfirmConfig } from '../popconfirm'
import { renderMessage } from '../message'
import type { MessageConfig } from '../message'
import { renderNotification } from '../notification'
import type { NotificationConfig } from '../notification'
import { renderCheckbox } from '../checkbox'
import type { CheckboxConfig } from '../checkbox'
import { renderIcon } from '../icon'
import type { IconConfig } from '../icon'
import { renderHtmlPreview } from '../html-preview'
import type { HtmlPreviewConfig } from '../html-preview'
import { renderAffix } from '../affix'
import type { AffixConfig } from '../affix'
import { renderBacktop } from '../backtop'
import type { BacktopConfig } from '../backtop'
import { renderScrollbar } from '../scrollbar'
import type { ScrollbarConfig } from '../scrollbar'
import { renderWatermark } from '../watermark'
import type { WatermarkConfig } from '../watermark'
import { renderSplitter } from '../splitter'
import type { SplitterConfig } from '../splitter'
import { renderCalendar } from '../calendar'
import type { CalendarConfig } from '../calendar'

import { renderSpace } from '../space'
import type { SpaceConfig } from '../space'

import { renderButtonGroup } from '../button-group'
import type { ButtonGroupConfig } from '../button-group'

import { renderAvatarGroup } from '../avatar-group'
import type { AvatarGroupConfig } from '../avatar-group'

export type NativeNode = AvatarGroupConfig | ButtonGroupConfig | SpaceConfig | TypographyConfig
  | LinkConfig
  | DividerConfig
  | FlexConfig
  | GridConfig
  | CardConfig
  | AvatarConfig
  | BadgeConfig
  | TagConfig
  | AlertConfig
  | EmptyConfig
  | ResultConfig
  | ProgressConfig
  | MediaConfig
  | SpinnerConfig
  | SkeletonConfig
  | StatisticConfig
  | BreadcrumbConfig
  | StepsConfig
  | TimelineConfig
  | CollapseConfig
  | PaginationConfig
  | SwitchConfig
  | SegmentedConfig
  | SliderConfig
  | InputConfig
  | TextareaConfig
  | InputNumberConfig
  | SelectConfig
  | CheckboxGroupConfig
  | DatePickerConfig
  | TimePickerConfig
  | DateTimePickerConfig
  | ColorPickerConfig
  | AutocompleteConfig
  | RateConfig
  | UploadConfig
  | TooltipConfig
  | PopoverConfig
  | RadioGroupConfig
  | TreeConfig
  | TreeSelectConfig
  | CascaderConfig
  | TransferConfig
  | DescriptionsConfig
  | ListConfig
  | MenuConfig
  | DropdownConfig
  | AnchorConfig
  | CarouselConfig
  | PopconfirmConfig
  | MessageConfig
  | NotificationConfig
  | CheckboxConfig
  | IconConfig
  | HtmlPreviewConfig
  | AffixConfig
  | BacktopConfig
  | ScrollbarConfig
  | WatermarkConfig
  | SplitterConfig
  | CalendarConfig

const renderers = {
  avatarGroup: renderAvatarGroup,
  buttonGroup: renderButtonGroup,
  space: renderSpace,
  typography: renderTypography,
  link: renderLink,
  divider: renderDivider,
  flex: renderFlex,
  grid: renderGrid,
  card: renderCard,
  avatar: renderAvatar,
  badge: renderBadge,
  tag: renderTag,
  alert: renderAlert,
  empty: renderEmpty,
  result: renderResult,
  progress: renderProgress,
  media: renderMedia,
  spinner: renderSpinner,
  skeleton: renderSkeleton,
  statistic: renderStatistic,
  breadcrumb: renderBreadcrumb,
  steps: renderSteps,
  timeline: renderTimeline,
  collapse: renderCollapse,
  pagination: renderPagination,
  switch: renderSwitch,
  segmented: renderSegmented,
  slider: renderSlider,
  input: renderInput,
  textarea: renderTextarea,
  inputNumber: renderInputNumber,
  select: renderSelect,
  checkboxGroup: renderCheckboxGroup,
  datePicker: renderDatePicker,
  timePicker: renderTimePicker,
  dateTimePicker: renderDateTimePicker,
  colorPicker: renderColorPicker,
  autocomplete: renderAutocomplete,
  rate: renderRate,
  upload: renderUpload,
  tooltip: renderTooltip,
  popover: renderPopover,
  radioGroup: renderRadioGroup,
  tree: renderTree,
  treeSelect: renderTreeSelect,
  cascader: renderCascader,
  transfer: renderTransfer,
  descriptions: renderDescriptions,
  list: renderList,
  menu: renderMenu,
  dropdown: renderDropdown,
  anchor: renderAnchor,
  carousel: renderCarousel,
  popconfirm: renderPopconfirm,
  message: renderMessage,
  notification: renderNotification,
  checkbox: renderCheckbox,
  icon: renderIcon,
  htmlPreview: renderHtmlPreview,
  affix: renderAffix,
  backtop: renderBacktop,
  scrollbar: renderScrollbar,
  watermark: renderWatermark,
  splitter: renderSplitter,
  calendar: renderCalendar,
} satisfies Record<NativeNode['type'], unknown>

export function renderNative<N>(node: NativeNode, runtime: NativeRuntime<N>): N {
  const render = renderers[node.type] as (config: NativeNode, adapter: NativeRuntime<N>) => N
  return render(node, runtime)
}
