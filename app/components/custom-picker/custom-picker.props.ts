import { PickerProps } from '@react-native-community/picker/typings/Picker'

interface PickerItem {
  value: string
  label: string
}
export interface CustomPickerProps extends PickerProps{
  items: PickerItem[]
  isVisible: boolean
  onBackdropPress?: () => void,
  showPickerText?: boolean
  text?: string
  onPress?: () => void,
  pickerStyles?: any,
  prompt?: string,
  selectedValue?: string
  done?: string
  onValueChange?: (value: any, index: number) => void,
  promptStyles?: any,
  pickerItemsStyle?: any
  variableHeight?: any
}
