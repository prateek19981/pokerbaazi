import React, { useCallback, useMemo, useState } from 'react'
import Animated, { runOnUI, SharedValue, useAnimatedProps, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { View, Text, ScrollView, TextInput, TextInputProps } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

import { CustomButton } from '@components'

import { styles } from './test-performance.styles'

const AnimatedText = Animated.createAnimatedComponent(TextInput)

// Suppress TypeScript error
declare let performance: any

function start(count: number) {
  'worklet'
  global['count'] = count
  global['start'] = null
  global['ticks'] = []
}

function count() {
  'worklet'
  const time = performance.now()
  global['ticks'].push(global['start'] ? time - global['start'] : 0)
  global['start'] = time
}

function print(loggerText: SharedValue<string>) {
  'worklet'

  const count = global['count']
  const ticks = global['ticks'].length
  const total = global['ticks'].reduce((t, i) => t + i, 0)
  const frame = Math.round((total / ticks) * count * 100) / 100
  const min = Math.min(...global['ticks'])
  const max = Math.max(...global['ticks'])

  const output: string[] = []

  output.push('')

  output.push('Count of elements:        ' + count)
  output.push('Total / min / max (ms):   ' + `${total} / ${min} / ${max}`)
  output.push('Ticks (useAnimatedStyle): ' + ticks)
  output.push('Frame (ms, average):      ' + frame)

  output.push('')

  while (global['ticks'].length > 0) {
    const frameTicks = global['ticks'].splice(0, count)
    const frameTotal = frameTicks.reduce((t, i) => t + i, 0)
    output.push(frameTicks + ` = ${frameTotal}`)
  }

  output.push('')

  loggerText.value = output.join('\r\n')
}

interface AnimatedPointsProps {
  timeline: SharedValue<number>,
  sourceAngle: SharedValue<number>,
  targetAngle: SharedValue<number>,
}

const AnimatedPoint = (props: AnimatedPointsProps) => {

  const { timeline, sourceAngle, targetAngle } = props

  const [orbit] = useState(Math.random() * Device.tableWidth * 0.4 + Device.tableWidth * 0.1)
  const [phase] = useState(Math.random() * Math.PI * 2)

  const style = useAnimatedStyle(() => {
    timeline.value > 0 && count()
    const angleValue = sourceAngle.value + (targetAngle.value - sourceAngle.value) * timeline.value
    return {
      // backgroundColor: (timelineValue === 0 || timelineValue === 1) ? 'red' : 'green',
      transform: [
        { translateX: Math.cos(angleValue + phase) * orbit },
        { translateY: Math.sin(angleValue + phase) * orbit },
      ]
    }
  })

  return (
    <Animated.View style={[styles.Point, style]} />
  )

}

export const TestPerformanceStory = () => {

  const [count, setCount] = useState<number>(25)

  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  const timeline = useSharedValue<number>(0, true)

  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  const sourceAngle = useSharedValue<number>(0, true)

  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  const targetAngle = useSharedValue<number>(0, true)

  // Logger text
  const loggerText = useSharedValue<string>('')

  const decrementCount = useCallback(() => count > 0 && setCount(count - 5), [count])
  const incrementCount = useCallback(() => setCount(count + 5), [count])

  const testReanimated = useCallback(() => {
    runOnUI(start)(count)
    targetAngle.value = sourceAngle.value + Math.random() * Math.PI
    timeline.value = withTiming(1, { duration: 2000 }, (finished) => {
      if (finished) {
        sourceAngle.value = targetAngle.value
        timeline.value = 0
        print(loggerText)
      }
    })
  }, [count])

  const points = useMemo(() => {
    return Array(count).fill(0).map((v, i) => {
      return (
        <AnimatedPoint key={`point-${i}`} timeline={timeline} sourceAngle={sourceAngle} targetAngle={targetAngle}/>
      )
    })
  }, [count])

  const loggerProps = useAnimatedProps(() => {
    return { text: loggerText.value } as TextInputProps
  })

  return (
    <View style={styles.Container}>
      <View style={styles.PointsContainer}>
        {points}
        <View style={styles.TestButtonContainer}>
          <CustomButton
            type={'solid'}
            onPress={() => decrementCount()}
            title={'<'} disabled={count <= 0}
            titleStyle={styles.ButtonTitle}
            style={[styles.Button, styles.TestButtonSmall]}
          />
          <Text style={styles.ElementsCountText}>{count}</Text>
          <CustomButton
            type={'solid'}
            onPress={() => incrementCount()}
            title={'>'}
            titleStyle={styles.ButtonTitle}
            style={[styles.Button, styles.TestButtonSmall]}
          />
        </View>
        <View style={styles.TestButtonContainer}>
          <CustomButton
            type={'solid'}
            onPress={() => testReanimated()}
            title={'Test'} disabled={count <= 0}
            containerStyle={styles.TestButtonContainer}
            titleStyle={styles.ButtonTitle}
            style={styles.Button}
          />
        </View>
      </View>
      <ScrollView style={styles.LoggerView}>
        <AnimatedText style={styles.LoggerViewText} animatedProps={loggerProps} multiline={true} editable={false} value={''}/>
      </ScrollView>
    </View>
  )
}
