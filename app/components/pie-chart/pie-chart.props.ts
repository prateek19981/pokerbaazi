import { ViewStyle } from 'react-native'

export interface PieChartProps {
  radius?: number
  strokeWidth?: number
  segmentPercents: number[]
  gaugeText?: string
  segmentColors: string[]
  fillColor?: string
  defaultColor?: string
  containerStyle?: ViewStyle
  gaugeTextStyle?: ViewStyle
  gaugeTextContainerStyle?: ViewStyle

}
