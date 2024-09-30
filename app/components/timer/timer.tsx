import { TextInput, View } from 'react-native'
import React, { forwardRef, memo, Ref, useEffect, useImperativeHandle, useRef } from 'react'
import { Defs, LinearGradient, Rect, Stop, Svg } from 'react-native-svg'

import { colors } from '@theme'

import { CustomText, CustomTextInput } from '../custom-native-components'

import { styles } from './timer.styles'

export interface TimerRef {
  startTimer: (time: number) => void
}
interface TimerProps {
  ref?: TimerRef
  onTimeFinish: () => void
}

export const Timer = memo(forwardRef((props: TimerProps, ref: Ref<TimerRef>) => {
  const { onTimeFinish } = props
  const breakTime = useRef(0)
  const startTime = useRef<number>()
  const timerInterval = useRef<ReturnType<typeof setTimeout>>()
  const minutesRef = useRef<TextInput[]>([]).current
  const secondsRef = useRef<TextInput[]>([]).current
  const colonRef = useRef<View>(null)

  const setTimerValue = useRef((timerValue) => {
    const minutes = String(Math.floor(timerValue / 60)).padStart(2, '0')
    const seconds = String(timerValue % 60).padStart(2, '0')

    minutesRef[0]?.setNativeProps({ text: minutes[0] })
    minutesRef[1]?.setNativeProps({ text: minutes[1] })
    secondsRef[0]?.setNativeProps({ text: seconds[0] })
    secondsRef[1]?.setNativeProps({ text: seconds[1] })

  }).current

  const toggleColon = useRef((show: boolean) => {
    colonRef.current?.setNativeProps({ opacity: show ? 1 : 0 })
  }).current

  const changeTimerValue = (hideColon = false): void => {
    clearTimeout(timerInterval.current)
    timerInterval.current = setTimeout(() => {
      if (!startTime.current) return
      const remaining = Math.ceil((startTime.current + breakTime.current * 60 * 1000 - Date.now()) / 1000)
      setTimerValue(remaining)
      if (remaining > 0) {
        toggleColon(hideColon)
        changeTimerValue(!hideColon)
      } else {
        onTimeFinish()
        clearTimeout(timerInterval.current)
      }
    }, 500)
  }

  const startTimer = useRef((time: number) => {
    if (time) {
      startTime.current = Date.now()
      clearTimeout(timerInterval.current)
      breakTime.current = time
      const seconds = Math.ceil(time * 60)
      setTimerValue(seconds)
      changeTimerValue(true)
    }
  }).current

  useEffect(() => (): void => {
    if (timerInterval.current) {
      clearTimeout(timerInterval.current)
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
          <CustomTextInput
            ref={(inputRef) => {
              if (inputRef) {
                minutesRef[0] = inputRef
              }
            }}
            style={styles.TimerLabel}
            editable={false}
            underlineColorAndroid={undefined}
          />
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
          <CustomTextInput
            ref={(inputRef) => {
              if (inputRef) {
                minutesRef[1] = inputRef
              }
            }}
            style={styles.TimerLabel}
            editable={false}
            underlineColorAndroid={undefined}
          />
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
          <CustomTextInput
            ref={(inputRef) => {
              if (inputRef) {
                secondsRef[0] = inputRef
              }
            }}
            style={styles.TimerLabel}
            editable={false}
            underlineColorAndroid={undefined}
          />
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
          <CustomTextInput
            ref={(inputRef) => {
              if (inputRef) {
                secondsRef[1] = inputRef
              }
            }}
            style={styles.TimerLabel}
            editable={false}
            underlineColorAndroid={undefined}
          />
        </View>
      </Svg>
    </View>
  )
}))
