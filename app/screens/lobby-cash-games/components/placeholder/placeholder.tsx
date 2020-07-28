import * as React from 'react'
import { Animated, View } from 'react-native'
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg'
import { placeholderStyles as styles } from './placeholder.styles'
import { PlaceholderProps } from './placeholder.props'
import { Color } from '../../utils/colors'

const AnimatedSvg = Animated.createAnimatedComponent(Svg);

export const Placeholder: React.FunctionComponent<PlaceholderProps> = React.memo((props) => {
  const {
    style,
    width = null,
    height = null,
    colors = [Color.GREY_C5, Color.GREY_EB, Color.GREY_C5],
    backgroundColor = Color.GREY_C5,
    location = [0.10, 0.5, 0.90],
    animateValue,
    animationProps,
    opacity,
    top,
    left
  } = props

  if (colors.length !== location.length) {
    throw new Error('Placeholder: Length of colors and location props should be equal')
  }
  const { x1 = 0, y1 = 0, x2 = 1, y2 = 1, startPosition = 0, endPosition = 0 } = animationProps || {};

  const animateValueX = animateValue.interpolate({
    inputRange: [0, 1],
    outputRange: [startPosition, endPosition],
  })

  return (
    <View
      style={[styles.Wrapper, { width, height, backgroundColor, top, left, ...style }]}
    >
      <View
        style={{ flex: 1, width, height }}
      >
        <AnimatedSvg style={{
          flex: 1,
          opacity: opacity && opacity.interpolate({ inputRange: [0, 0.99, 1], outputRange: [0, 0.5, 1] }),
          transform: [{ translateX: animateValueX }]
        }}
          width="100%" height="100%"  >
          <Defs>
            <LinearGradient id="grad" x1={x1} y1={y1} x2={x2} y2={y2} >
              {colors.map((color, index) => (
                <Stop key={index} offset={location[index]} stopColor={color} />
              ))}
            </LinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height="100%" fill="url(#grad)" />
        </AnimatedSvg>
      </View>
    </View >
  )
})
