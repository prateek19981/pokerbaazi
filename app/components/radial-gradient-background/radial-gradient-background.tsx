import * as React from 'react'
import { View } from 'react-native'
import { Defs, RadialGradient, Rect, Stop, Svg } from 'react-native-svg'
import { styles, HEIGHT, WIDTH } from './radial-gradient-background.styles'
import { Logger } from '@baazi-games/rn-services-logger'

/**
 * A component to render a background with a radial gradient using SVG in React Native.
 * @param {RadialColorType[]} props.colors - Array of objects specifying colors, offsets, and opacity for the gradient stops (atleast two colors).
 * @param {string | number} [props.verticalRadius='50%'] - The vertical radius of the gradient (default is '50%').
 * @param {string | number} [props.horizontalRadius='50%'] - The horizontal radius of the gradient (default is '50%').
 * @param {boolean} [props.containWidth=false] - Flag to contain the gradient width to the window width (default is false).
 * @returns {JSX.Element} - Returns a React Native View with SVG representing the radial gradient background.
 */
export const RadialGradientBackground = (props: RadialGradientBackgroundProps): JSX.Element => {
  const { colors = [], verticalRadius = '50%', horizontalRadius = '50%', containWidth = false } = props
  const extraBackgroundForContainHeight = { backgroundColor: colors[colors.length - 1].color }

  // render fail cases
  if (colors.length < 2) {
    Logger.error('gradient requires atleast two color formats')
    return null
  }

  const gradientStops = colors.map(({ color, opacity, offset }, index) => {
    const stopOffset = offset === 'undefined' ? `${(index / (colors.length - 1)) * 100}%` : offset
    return <Stop key={color + index} offset={stopOffset} stopColor={color} stopOpacity={opacity} />
  })

  // Note: contain width will not work properly around if there is opacity in color array(some svg bug)
  if (containWidth) {
    return (
      <View style={styles.RadialContainer}>
        <Svg height={WIDTH} width={WIDTH}>
          <Defs>
            <RadialGradient
              id="grad"
              cx="50%"
              cy="50%"
              rx={horizontalRadius}
              ry={verticalRadius}
              fx="50%"
              fy="50%"
              gradientUnits="userSpaceOnUse"
            >
              {gradientStops}
            </RadialGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height="100%" fill="url(#grad)" clipPath="url(#clip)" />
        </Svg>
      </View>
    )
  }

  return (
    <View style={[styles.RadialContainer, extraBackgroundForContainHeight]}>
      <Svg height={HEIGHT} width={HEIGHT}>
        <Defs>
          <RadialGradient
            id="grad"
            cx="50%"
            cy="50%"
            rx={horizontalRadius}
            ry={verticalRadius}
            fx="50%"
            fy="50%"
            gradientUnits="userSpaceOnUse"
          >
            {gradientStops}
          </RadialGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill="url(#grad)" clipPath="url(#clip)" />
      </Svg>
    </View>
  )
}

interface RadialColorType {
  color: string
  offset: number | string
  opacity: number | string
}
interface RadialGradientBackgroundProps {
  colors: RadialColorType[]
  verticalRadius?: string | number
  horizontalRadius?: string | number
  containWidth?: boolean
}
