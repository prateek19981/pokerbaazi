import React from 'react'
import Animated from 'react-native-reanimated'
import { colors } from '../utis/constants'
import { arrayRotate, randomIntFromInterval } from '../utis/utils'
import { styles } from './card-content.styles'

type Props = {
  index: number
}
export const CardContent = ({ index }: Props) => {
  const getMarginBottom = (colorIndex) => {
    return (colorIndex === 2 || colorIndex === 4) ? 16 : 4
  }
  return (
    <>
      {colors.map((_, colorIndex) => (
        <Animated.View
          key={colorIndex}
          style={[
            styles.bar,
            {
              width: randomIntFromInterval(30, 65),
              marginBottom: getMarginBottom(colorIndex),
              backgroundColor: arrayRotate(colors, index % 2)[colorIndex],
            },
          ]}
        />
      ))}
    </>
  )
}
