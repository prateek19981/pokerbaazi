import { StyleProp, ViewStyle } from 'react-native'

export interface FilterButtonsProps {
  filters?: Array<{ title, name, selected?: boolean }>
  onFilterPress?: (filterPressed, index) => void
  style?: StyleProp<ViewStyle>
  onPress?: (arg) => void
  selectedColor?: string
}
