import React, { JSX } from 'react'
import { Dimensions, View } from 'react-native'
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { styles } from './test-perf-bokeh.styles'

const { width, height } = Dimensions.get('window')

const getRandomWidth = (): number => Math.random() * width

const getRandomHeight = (): number => Math.random() * height

const getRandomHue = (): number => 100 + Math.random() * 100

const getRandomPositionDiff = (): number => -100 + Math.random() * 200

const getRandomHueDiff = (): number => Math.random() * 100

const Circle = (): JSX.Element => {
  const left = useSharedValue(getRandomWidth(), true)
  const top = useSharedValue(getRandomHeight(), true)
  const hue = useSharedValue(getRandomHue(), true)

  const duration = 2000 + Math.random() * 1000
  const power = Math.random()
  const config = { duration, easing: Easing.linear }

  const update = (): void => {
    left.value = withTiming(left.value + getRandomPositionDiff(), config)
    top.value = withTiming(top.value + getRandomPositionDiff(), config)
    hue.value = withTiming(hue.value + getRandomHueDiff(), config)
  }

  React.useEffect(() => {
    update()
    const id = setInterval(update, duration)
    return (): void => clearInterval(id)
  })

  const animatedStyle = useAnimatedStyle(() => {
    const size = 100 + power * 250
    return {
      backgroundColor: `hsl(${hue.value}, 100%, 50%)`,
      width: size,
      height: size,
      top: top.value - size / 2,
      left: left.value - size / 2,
      opacity: 0.1 + (1 - power) * 0.1
      // transform: [
      //   { translateX: top.value - size / 2 },
      //   { translateY: left.value - size / 2 },
      // ]
    }
  }, [])

  return <Animated.View style={[styles.Bokeh, animatedStyle]} />
}

interface BokehProps {
  count: number
}

const Bokeh = ({ count }: BokehProps): JSX.Element => (
  <>
    {[...Array(count)].map((_, i) => (
      <Circle key={i} />
    ))}
  </>
)

export const TestPerfBokehStory = (): JSX.Element => (
  <View style={styles.Container}>
    <Bokeh count={100} />
  </View>
)
