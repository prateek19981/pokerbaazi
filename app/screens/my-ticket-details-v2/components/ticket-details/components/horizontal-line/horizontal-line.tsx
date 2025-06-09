import React, { JSX } from 'react'
import Svg, { Line } from 'react-native-svg'

type HorizontalLineProps = {
  width?: string | number
  height?: number
  color?: string
}

export const HorizontalLine = ({ width = '100%', height = 2, color = '#DADADA' }: HorizontalLineProps): JSX.Element => (
  <Svg height={height} width={width}>
    <Line
      x1="0"
      y1={height / 2}
      x2="100%"
      y2={height / 2}
      stroke={color}
      strokeWidth="1"
      strokeDasharray="4,2" // 4 units dash, 2 units gap
    />
  </Svg>
)
