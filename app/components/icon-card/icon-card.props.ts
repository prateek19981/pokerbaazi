import { StyleProp, ViewStyle } from 'react-native'

export interface IconCardProps {
  deck?: string
  suit: string
  rank: string
  style?: StyleProp<ViewStyle>
}
