import React, { useCallback, useMemo, useState } from 'react'
import Animated, { runOnUI, SharedValue, useAnimatedProps, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { View, Text, ScrollView, TextInput, TextInputProps } from 'react-native'
import { Button } from '@components'
import { styles } from './test-performance.styles'
import { Device } from '@baazi-games/rn-utils-device'

const AnimatedText = Animated.createAnimatedComponent(TextInput)

// Suppress TypeScript error
declare let performance: any

function start(elementsCount: number) {
  'worklet'
  global['start'] = performance.now()
  global['ticks'] = []
  global['elementsCount'] = elementsCount
}

function count() {
  'worklet'
  if (!global['ticks']) return
  if (!global['start']) return
  const time = performance.now()
  global['ticks'].push(time - global['start'])
  global['start'] = time
}

function print(loggerText: SharedValue<string>) {
  'worklet'
  const count = global['elementsCount']
  const ticks = global['ticks'].length
  const total = global['ticks'].reduce((t, i) => t + i, 0)
  const frame = Math.round((total / ticks) * count * 100) / 100
  const min = Math.min(...global['ticks'])
  const max = Math.max(...global['ticks'])

  const output = []

  output.push('')

  output.push('Count of elements:        ' + count)
  output.push('Ticks (useAnimatedStyle): ' + ticks)
  output.push('Total (ms):               ' + total)
  output.push('Frame (ms, average):      ' + frame)
  output.push('Min/Max (ms):             ' + `${min}/${max}`)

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
  const [size] = useState(Math.random() * 32)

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

  const [elementsCount, setElementsCount] = useState<number>(25)

  const timeline = useSharedValue<number>(0)
  const sourceAngle = useSharedValue<number>(0)
  const targetAngle = useSharedValue<number>(0)
  const loggerText = useSharedValue<string>('')

  const decrementCount = useCallback(() => elementsCount > 0 && setElementsCount(elementsCount - 5), [elementsCount])
  const incrementCount = useCallback(() => setElementsCount(elementsCount + 5), [elementsCount])

  const testReanimated = useCallback(() => {
    runOnUI(start)(elementsCount)
    targetAngle.value = sourceAngle.value + Math.random() * Math.PI
    timeline.value = withTiming(1, { duration: 2000 }, (finished) => {
      if (finished) {
        sourceAngle.value = targetAngle.value
        timeline.value = 0
        print(loggerText)
      }
    })
  }, [elementsCount])

  const points = useMemo(() => {
    return Array(elementsCount).fill(0).map((v, i) => {
      return (
        <AnimatedPoint key={`point-${i}`} timeline={timeline} sourceAngle={sourceAngle} targetAngle={targetAngle}/>
      )
    })
  }, [elementsCount])

  const loggerProps = useAnimatedProps(() => {
    return { text: loggerText.value } as TextInputProps
  })

  return (
    <View style={styles.Container}>
      <View style={styles.PointsContainer}>
        {points}
        <View style={styles.TestButtonContainer}>
          <Button onPress={() => decrementCount()} title={'<'} disabled={elementsCount <= 0} titleStyle={styles.TestButtonTitle} buttonStyle={[styles.TestButton, styles.TestButtonSmall]} />
          <Text style={styles.ElementsCountText}>{elementsCount}</Text>
          <Button onPress={() => incrementCount()} title={'>'} titleStyle={styles.TestButtonTitle} buttonStyle={[styles.TestButton, styles.TestButtonSmall]} />
        </View>
        <View style={styles.TestButtonContainer}>
          <Button onPress={() => testReanimated()} title={'Test'} disabled={elementsCount <= 0} containerStyle={styles.TestButtonContainer} titleStyle={styles.TestButtonTitle} buttonStyle={styles.TestButton} />
        </View>
      </View>
      <ScrollView style={styles.LoggerView}>
        <AnimatedText style={styles.LoggerViewText} animatedProps={loggerProps} multiline={true} editable={false} value={''}/>
      </ScrollView>
    </View>
  )
}
