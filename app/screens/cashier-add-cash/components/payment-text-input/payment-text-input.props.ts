import React, { Ref } from 'react'
import { KeyboardTypeOptions, ReturnKeyTypeOptions } from 'react-native'
import { Input } from '@components'

export interface PaymentTextInputProps {
  keyboardType?: KeyboardTypeOptions
  placeholder?: string
  placeholderTextColor?: string
  value?: any
  onChangeText
  maxLength?: number
  secureTextEntry?: boolean
  returnKeyType?: ReturnKeyTypeOptions
  onSubmitEditing?
  descriptiveText?: string
  isError?: string
  errorText?: any
  errorTextStyle?: object
  containerStyle?: object
  descriptiveTextStyle?: object
  style?: object
  autoFocus?: boolean
  ref?: Ref<typeof Input>
  isUnderline?: boolean
  placeholderStyle?: object
  leftIcon?: any
  rightIcon?: any
  placeholderY?: number
  setValue?: (defaultValue) => void
  defaultValue?: string
  editable?: boolean
  isAnimationRequired?: boolean
  allowSpacedValue?: boolean
  contextMenuHidden?: boolean
  onFocus?: () => void
  onBlur?: () => void
  focussed?: boolean
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters' | undefined
  placeholderInsideTextInput?: string
  rightIconContainerStyle?: object
  inputRef?: React.MutableRefObject<null>
}
