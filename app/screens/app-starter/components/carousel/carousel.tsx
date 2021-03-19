import React, { FunctionComponent, useEffect, useMemo, useRef } from 'react'
import { Animated, Easing } from 'react-native'
import { Device } from '@utils'

import { styles } from './carousel.styles'
import CarouselProps from './carousel.props'

const {
  loop,
  sequence,
  timing,
  Value
} = Animated

export const Carousel: FunctionComponent<CarouselProps> = (props) => {
  const { style, data = [], autoplay = true } = props

  const isAnimated = data.length > 1

  const _data = useMemo(() => (
    isAnimated ? [...data, data[0]] : data
  ), [data, isAnimated])

  const currentIndex = useRef(new Value(0)).current
  const animation = useRef(null)

  useEffect(() => {
    if (animation.current && !autoplay && isAnimated) {
      animation.current.stop()
    } else if (isAnimated) {
      animation.current = loop(
        sequence(_data.map((el, index) => {
          const isLast = index === _data.length - 1

          return (
            timing(currentIndex, {
              toValue: isLast ? 0 : index + 1,
              delay: isLast ? 0 : 4000,
              duration: isLast ? 0 : 800,
              easing: Easing.inOut(Easing.ease),
              useNativeDriver: true,
            })
          )
        }))
      ).start()
    }

    return () => {
      if (animation.current) {
        animation.current.stop()
      }
    }
  }, [_data, autoplay, currentIndex, data.length, isAnimated])

  return (
    <Animated.View style={[style, styles.Container]}>
      {_data.map((el, index) => {
        const animatedStyles = {
          opacity: currentIndex.interpolate({
            inputRange: [index - 1, index, index + 1],
            outputRange: [0, 1, 0],
          }),
          transform: [{
            translateX: currentIndex.interpolate({
              inputRange: [index - 1, index, index + 1],
              outputRange: [Device.windowWidth, 0, -Device.windowWidth],
              extrapolate: 'clamp'
            }),
          }]
        }

        return (
          <Animated.Text
            key={index}
            style={[styles.Text, animatedStyles]}
          >
            {el}
          </Animated.Text>
        )
      })}
    </Animated.View>
  )
}
