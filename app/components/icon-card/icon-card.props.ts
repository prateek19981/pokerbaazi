import { StyleProp, ViewStyle } from 'react-native'

export interface IconCardProps {
  deck?: string
  suit: string
  value: string
  style?: StyleProp<ViewStyle>
}
