import React, { useCallback } from 'react'
import { View } from 'react-native'
import { Button } from '@components'
import { styles } from './test-performance.styles'
import Animated, { runOnUI, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { Device } from '@baazi-games/rn-utils-device'

const ELEMENTS_COUNT = 25

const ELEMENTS_PER_STYLE = 1

// Suppress TypeScript error
declare let performance: any

function start() {
  'worklet'
  global['start'] = performance.now()
  global['ticks'] = []
}

function count() {
  'worklet'
  const time = performance.now()
  global['ticks'].push(time - global['start'])
  global['start'] = time
}

function print() {
  'worklet'
  const count = global['ticks'].length
  const total = global['ticks'].reduce((t, i) => t + i, 0)
  const average = total / count
  const msPerFrame = Math.round(100 * average * ELEMENTS_COUNT / ELEMENTS_PER_STYLE) / 100
  const arrayMin = Math.min(...global['ticks'])
  const arrayMax = Math.max(...global['ticks'])
  console.log('TIME (count/total/frame/min/max): ', count, total, msPerFrame, `(${arrayMin} + ${arrayMax}) / 2 = ${(arrayMin + arrayMax) / 2}`)
  console.log(global['ticks'])
  console.log('')
}

function createPointClosure(id: number, orbit: number, phase: number, size: number) {
  'worklet'
  global[`point-${id}`] = function(timelineValue, sourceAngle, targetAngle) {
    const angleValue = sourceAngle + (targetAngle - sourceAngle) * timelineValue
    return {
      // backgroundColor: (timelineValue === 0 || timelineValue === 1) ? 'red' : 'green',
      transform: [
        { translateX: Math.cos(angleValue + phase) * orbit },
        { translateY: Math.sin(angleValue + phase) * orbit },
      ]
    }
  }
}

export const TestPerformanceStory = () => {

  const timeline = useSharedValue<number>(0)
  const sourceAngle = useSharedValue<number>(0)
  const targetAngle = useSharedValue<number>(0)

  const array = Array(ELEMENTS_COUNT).fill(0)

  let prevStyle = null

  const pointClosures = array.map((item, i) => {

    const orbit = Math.random() * Device.tableWidth * 0.4 + Device.tableWidth * 0.1
    const phase = Math.random() * Math.PI * 2
    const size = Math.random() * 32

    return runOnUI(createPointClosure)(i, orbit, phase, size)

  })

  const animatedPoints = array.map((item, i) => {

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const style = (i % ELEMENTS_PER_STYLE === 0) ? useAnimatedStyle(() => {

      global['start'] && count()

      return global[`point-${i}`] ? global[`point-${i}`](timeline.value, sourceAngle.value, targetAngle.value) : {}

    }) : prevStyle

    if (i % ELEMENTS_PER_STYLE === 0) prevStyle = style

    return (
      <Animated.View key={`point-${i}`} style={[styles.Point, style]} />
    )

  })

  const testReanimated = useCallback(() => {

    runOnUI(start)()

    targetAngle.value = sourceAngle.value + Math.random() * Math.PI

    timeline.value = withTiming(1, { duration: 2000 }, (finished) => {
      sourceAngle.value = targetAngle.value
      timeline.value = 0
    })

    setTimeout(() => runOnUI(print)(), 2250)

  }, [])

  return (
    <View style={styles.Container}>
      {animatedPoints}
      <Button
        title={'Test'}
        containerStyle={styles.TestButtonContainer}
        titleStyle={styles.TestButtonTitle}
        buttonStyle={styles.TestButton}
        onPress={() => testReanimated()}
      />
    </View>
  )
}
