import React, { useEffect, useRef, useState } from 'react'
import {
  ViewStyle,
  StyleProp,
  Animated,
  Easing
} from 'react-native'
import { Color } from '../../../utils/colors'

export const Carousel: React.FunctionComponent<{
  data: string[]
  duration?: number
  useNativeDriver?: boolean
  width?: number
  height?: number
  size?: number
  autoplay?: boolean
  style?: Animated.WithAnimatedValue<StyleProp<ViewStyle>>
}> = ({
  data = [],
  useNativeDriver = true,
  duration = 1000,
  width = 300,
  height = 30,
  size = 14,
  autoplay = true,
  style,
}) => {
  const count = data.length
  const { current: anim } = useRef<Animated.Value>(new Animated.Value(0))
  const [current, setCurrent] = useState<number>(0)
  const { current: scroll } = useRef<Animated.Value>(new Animated.Value(0))
  const inputRange = [0, 1]
  const beforeStyleOpacity = 0.45

  const tick = () => {
    if (current < (count - 1)) {
      anim.setValue(0)
      setCurrent(current + 1)
    }
  }

  useEffect(() => {
    Animated.parallel([
      Animated.timing(scroll, {
        duration,
        toValue: current * (-height),
        easing: Easing.linear,
        useNativeDriver,
      }),
      Animated.timing(anim, {
        duration,
        toValue: 1,
        easing: Easing.linear,
        useNativeDriver,
      })
    ]).start()
    if (autoplay) {
      const id = setTimeout(tick, 2e3)
      return () => clearInterval(id)
    }
  }, [current, autoplay])

  const containerStyle: ViewStyle = {
    height: height * 3,
    width,
  }
  const listStyle: ViewStyle = {
    alignItems: 'center',
    transform: [{
      translateY: scroll
    }]
  }

  const currentStyle = {
    opacity: anim.interpolate({
      inputRange,
      outputRange: [beforeStyleOpacity, 1],
    }),
    transform: [{
      scale: anim.interpolate({
        inputRange,
        outputRange: [1, 1.3]
      })
    }]
  }

  const beforeStyle = {
    opacity: anim.interpolate({
      inputRange,
      outputRange: [0, beforeStyleOpacity],
    }),
  }

  const afterStyle = {
    opacity: anim.interpolate({
      inputRange,
      outputRange: [1, 0],
    }),
    transform: [{
      scale: anim.interpolate({
        inputRange,
        outputRange: [1.3, 1]
      })
    }]
  }

  const itemStyle = {
    opacity: 0,
    color: Color.GREY_62,
    fontSize: size,
    height,
    lineHeight: height,
    justifyContent: 'center',
    alignItems: 'center',
  }

  return (
    <Animated.View style={[containerStyle, style]}>
      <Animated.View style={listStyle}>
        {
          data.map((item, index) => (
            <Animated.Text style={[
              itemStyle,
              (current === index && currentStyle) ||
              ((current - 1) === index && afterStyle) ||
              ((current + 1) === index && beforeStyle),
            ]} key={index}>{item}</Animated.Text>
          ))
        }
      </Animated.View>
    </Animated.View>
  )
}
