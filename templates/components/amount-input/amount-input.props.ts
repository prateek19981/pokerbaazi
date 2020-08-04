import { KeyboardTypeOptions, ReturnKeyTypeOptions } from 'react-native'

export interface AmountInputProps {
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
  isError?: boolean
  errorText?: string
  errorTextStyle?: object
  customContainerStyle?: object
  descriptiveTextStyle?: object
  customTextInputStyle?: object
  placeholderInactiveFontSize?: number
  customAnimatedViewStyle?: object
  placeholderInactiveColor?: string
}
