import { Ref } from 'react'
import { KeyboardTypeOptions, ReturnKeyTypeOptions } from 'react-native'

export interface InputComponentProps {
  keyboardType?: KeyboardTypeOptions
  placeholder?: string
  value?: any
  onChangeText
  maxLength?: number
  secureTextEntry?: boolean
  returnKeyType?: ReturnKeyTypeOptions
  iconVisible?: boolean
  reference
  onSubmitEditing
  descriptiveText?: string
  isError?: string
  errorText?: any
  errorTextStyle?: object
  customContainerStyle?: object
  descriptiveTextStyle?: object
  customTextInputStyle?: object
  placeholderInactiveFontSize?: number
  customAnimatedViewStyle?: object
  placeholderInactiveColor?: string
  ref?: Ref<{ handleFocus: any; handleBlur: any }>
}
