import { StyleProp, ViewStyle } from 'react-native'

export interface IconFooterProps {
  icon: string
  active?: boolean
  style?: StyleProp<ViewStyle>
  isDarkTheme?: boolean
}
