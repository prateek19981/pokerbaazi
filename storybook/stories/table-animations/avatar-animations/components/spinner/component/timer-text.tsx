import React, { forwardRef, memo, Ref, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated, Easing, Image, Text, View } from 'react-native'
import images from '../../../../assets'
import { styles } from '../spinner-animation.styles'

interface Props {
  timer: number,
  ref?: Ref<{ startTime: any }>
}

export const TimerText: React.FunctionComponent<Props> = memo(forwardRef((props: Props, ref) => {
  const { timer } = props
  const [timerValue, setTimerValue] = useState(0)

  useEffect(() => {
    setTimerValue(timer)
  }, [])

  useEffect(() => {
    console.log('timer', timer, timerValue)
    if (timerValue > 0) {
      const timer = setInterval(() => setTimerValue(timerValue - 1), 1000)
      return () => clearInterval(timer)
    }
    return undefined
  }, [timerValue])

  // const timerValueText = useMemo(() => (
  //   <Text style={styles.progressNumber}>{timerValue}</Text>
  // ), [])

  return (
    <>
      <Text style={styles.progressNumber}>{timerValue}</Text>
    </>
  )
}))
