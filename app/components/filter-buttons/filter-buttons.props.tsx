import { StyleProp, ViewStyle } from 'react-native'

export interface FilterButtonsProps {
  filters?: Array<{ title, name, type?: string }>
  setDataFilter?: (arg) => void
  style?: StyleProp<ViewStyle>
  onPress?: (arg) => void
}
