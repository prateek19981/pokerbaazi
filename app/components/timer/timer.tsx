import { View } from 'react-native'
import React, { forwardRef, memo, useEffect, useImperativeHandle, useRef } from 'react'
import { Defs, LinearGradient, Rect, Stop, Svg } from 'react-native-svg'

import { colors } from '@theme'

import { CustomText, CustomTextInput } from '../custom-native-components'

import { styles } from './timer.styles'

interface TimerProps {
  onTimeFinish: () => void
}

export const Timer = memo(forwardRef((props: TimerProps, ref) => {
  const { onTimeFinish } = props
  const breakTime = useRef(0)
  const timerInterval = useRef(null)
  const minutesRef = useRef<Arrayany>([]).current
  const secondsRef = useRef<Arrayany>([]).current
  const colonRef = useRef<View>(null)

  const setTimerValue = useRef((timerValue) => {
    const minutes =
      Math.floor(timerValue / 60).toString().length === 1
        ? '0' + Math.floor(timerValue / 60).toString()
        : Math.floor(timerValue / 60).toString()
    const seconds =
      (timerValue % 60).toString().length === 1 ? '0' + (timerValue % 60).toString() : (timerValue % 60).toString()

    minutesRef[0].setNativeProps({ text: minutes[0] })
    minutesRef[1].setNativeProps({ text: minutes[1] })
    secondsRef[0].setNativeProps({ text: seconds[0] })
    secondsRef[1].setNativeProps({ text: seconds[1] })

  }).current

  const toggleColon = useRef((show: boolean) => {
    colonRef.current.setNativeProps({ opacity: show ? 1 : 0 })
  }).current

  const changeTimerValue = () => {
    let value = Math.ceil(breakTime.current * 60 * 2)
    let hideColon = false

    if (value > 0) {
      timerInterval.current = setInterval(() => {
        if (value === 0) {
          onTimeFinish()
          clearInterval(timerInterval.current)
        } else {
          value--
          if (hideColon) {
            toggleColon(false)
            setTimerValue(value / 2)
          } else {
            toggleColon(true)
          }
          hideColon = !hideColon
        }
      }, 500)
    }
  }

  const startTimer = useRef((time) => {
    if (time) {
      clearInterval(timerInterval.current)
      breakTime.current = time
      const seconds = Math.ceil(time * 60)
      setTimerValue(seconds)
      changeTimerValue()
    }
  }).current

  useEffect(() => {
    return () => {
      clearInterval(timerInterval.current)
    }
  }, [])

  useImperativeHandle(ref, () => ({ startTimer }))

  return (
    <View style={styles.FlexRow}>
      <Svg width="28" height="39" style={styles.SVGLabel}>
        <Defs>
          <LinearGradient id="grad1" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={colors.palette.white} stopOpacity="1" />
            <Stop offset="1" stopColor={colors.palette.whiteA0} stopOpacity="1" />
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="28" rx={'2'} ry={'2'} height="39" fill="url(#grad1)" />
        <View>
          <CustomTextInput ref={ref => { minutesRef[0] = ref }} style={styles.TimerLabel} editable={false} underlineColorAndroid={null}/>
        </View>
      </Svg>
      <Svg width="28" height="39" style={styles.SVGLabel}>
        <Defs>
          <LinearGradient id="grad2" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={colors.palette.white} stopOpacity="1" />
            <Stop offset="1" stopColor={colors.palette.whiteA0} stopOpacity="1" />
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="28" rx={'2'} ry={'2'} height="39" fill="url(#grad2)" />
        <View>
          <CustomTextInput ref={ref => { minutesRef[1] = ref }} style={styles.TimerLabel} editable={false} underlineColorAndroid={null}/>
        </View>
      </Svg>
      <View ref={colonRef} style={styles.Colon}>
        <CustomText style={styles.TimerColon}>:</CustomText>
      </View>
      <Svg width="28" height="39" style={styles.SVGLabel}>
        <Defs>
          <LinearGradient id="grad3" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={colors.palette.white} stopOpacity="1" />
            <Stop offset="1" stopColor={colors.palette.whiteA0} stopOpacity="1" />
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="28" height="39" rx={'2'} ry={'2'} fill="url(#grad3)" />
        <View>
          <CustomTextInput ref={ref => { secondsRef[0] = ref }} style={styles.TimerLabel} editable={false} underlineColorAndroid={null}/>
        </View>
      </Svg>
      <Svg width="28" height="39" style={styles.SVGLabel}>
        <Defs>
          <LinearGradient id="grad4" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={colors.palette.white} stopOpacity="1" />
            <Stop offset="1" stopColor={colors.palette.whiteA0} stopOpacity="1" />
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="28" height="39" rx={'2'} ry={'2'} fill="url(#grad4)" />
        <View>
          <CustomTextInput ref={ref => { secondsRef[1] = ref }} style={styles.TimerLabel} editable={false} underlineColorAndroid={null}/>
        </View>
      </Svg>
    </View>
  )
}))
