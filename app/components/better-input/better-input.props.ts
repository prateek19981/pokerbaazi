import { Ref } from 'react'
import { KeyboardTypeOptions, ReturnKeyTypeOptions } from 'react-native'

export interface BetterInputProps {
  keyboardType?: KeyboardTypeOptions
  placeholder?: string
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
  ref?: Ref<{ handleFocus: any; handleBlur: any }>
  isUnderline?: boolean
  placeholderStyle?: object,
  leftIcon?: any
  rightIcon?: any
  placeholderY?: number
}
