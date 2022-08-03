import { StyleProp, ViewStyle } from 'react-native'

export interface FilterButtonsMultipleProps {
  filters?: Array<{ title, name, type?: string }>
  setDataFilter?: (arg) => void
  style?: StyleProp<ViewStyle>
  reloading?: boolean
  focused?: boolean
  onFilterSelected?: ()=> void
}
