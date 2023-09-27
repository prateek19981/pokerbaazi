import React, { Ref } from 'react'
import { FlexStyle, StyleProp, ViewStyle } from 'react-native'

export interface TooltipProps {
  withPointer?: boolean
  popover?: React.ReactElement<any>
  toggleOnPress?: boolean
  toggleAction?: 'onPress' | 'onLongPress'
  height?: FlexStyle['height']
  width?: FlexStyle['width']
  containerStyle?: StyleProp<ViewStyle>
  pointerColor?: string
  onClose?: () => void
  onOpen?: () => void
  overlayColor?: string
  withOverlay?: boolean
  backgroundColor?: string
  highlightColor?: string
  skipAndroidStatusBar?: boolean
  statusBarTranslucent?:boolean
  ModalComponent?: typeof React.Component
  closeOnlyOnBackdropPress?: boolean
  children: React.ReactNode
  ref?: Ref<{
    toggleTooltip: () => void
  }>
}
