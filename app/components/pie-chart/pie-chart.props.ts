import { TextStyle, ViewStyle } from 'react-native'

export interface PieChartProps {
  type?: 'normal' | 'advance'
  radius?: number
  strokeWidth?: number
  zoomFactor?: number
  segmentPercents: number[]
  gaugeText?: string | number
  segmentColors: string[]
  fillColor?: string
  defaultColor?: string
  containerStyle?: ViewStyle
  gaugeTextStyle?: TextStyle
  gaugeTextContainerStyle?: ViewStyle
}
