interface PickerItem {
  value: string
  label: string
}
export interface CustomPickerProps {
  items: PickerItem[]
  isVisible: boolean
  onBackdropPress?: () => void,
  showPickerText?: boolean
  text?: string
  onPress?: () => void,
  pickerStyles?: any
}
