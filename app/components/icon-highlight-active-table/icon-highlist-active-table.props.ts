import { StyleProp, ViewStyle } from 'react-native'

export interface HighlightActiveTableProps {
  icon: 'white' | 'yellow'
  style?: StyleProp<ViewStyle>,
  iconDirection: 'left' | 'right'
}
