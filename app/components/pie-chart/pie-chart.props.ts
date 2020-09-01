import { TextStyle, ViewStyle } from 'react-native'

export interface PieChartProps {
  radius?: number
  strokeWidth?: number
  segmentPercents: number[]
  gaugeText?: string | number
  segmentColors: string[]
  fillColor?: string
  defaultColor?: string
  containerStyle?: ViewStyle
  gaugeTextStyle?: TextStyle
  gaugeTextContainerStyle?: ViewStyle
}
