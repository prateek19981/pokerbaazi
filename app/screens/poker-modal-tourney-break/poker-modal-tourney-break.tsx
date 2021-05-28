import React, { forwardRef, memo, useEffect, useImperativeHandle, useRef } from 'react'
import { Text, TextInput, View } from 'react-native'
import { styles } from './poker-modal-tourney-break.styles'
import { SwipeModal } from '@components'
import { CustomSvg } from '@utils'
import { colors, Icon } from '@theme'
import { Sentry } from '@services'

interface PokerModalTournamentBreakProps { }

export const PokerModalTourneyBreak = memo(forwardRef((props: PokerModalTournamentBreakProps, ref) => {

  const timerInterval = useRef(null)
  const breakModalRef = useRef(null)
  const breakTime = useRef(0)
  const isAddOn = useRef(false).current

  const minutesRef = useRef<Array<TextInput>>([]).current
  const secondsRef = useRef<Array<TextInput>>([]).current
  const headerRef = useRef<TextInput>(null)
  const colonRef = useRef<View>(null)
  const modalContainerRef = useRef<View>(null)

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

  const hide = () => {
    modalContainerRef.current.setNativeProps({ display: 'none' })

    if (!breakModalRef?.current) {
      Sentry.log(`Screen: poker-modal-toruney-break, method: hide, ref: breakModalRef, refValue: ${breakModalRef}`)
    }
    breakModalRef.current && breakModalRef.current.hide()
    clearInterval(timerInterval.current)
  }

  const changeTimerValue = () => {
    let value = breakTime.current * 60 * 2
    let hideColon = false

    if (value > 0) {
      timerInterval.current = setInterval(() => {
        if (value === 0) {
          hide()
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

  const setTimer = useRef((time) => {
    if (time) {
      clearInterval(timerInterval.current)
      breakTime.current = time
      setTimerValue(time * 60)
      changeTimerValue()
    }
  }).current

  const setData = (data) => {
    if (data.isAddOn) {
      headerRef.current.setNativeProps({ text: 'ADD-ON BREAK' })
    } else {
      headerRef.current.setNativeProps({ text: 'BREAK' })
    }
  }

  const show = (data) => {
    modalContainerRef.current.setNativeProps({ display: 'flex' })
    setData(data)

    if (!breakModalRef?.current) {
      Sentry.log(`Screen: poker-modal-toruney-break, method: show, ref: breakModalRef, refValue: ${breakModalRef}`)
    }
    breakModalRef.current && breakModalRef.current.show()
  }

  const timeReset = () => {
    clearInterval(timerInterval.current)
    setTimerValue(breakTime.current * 60)
  }

  useEffect(() => {
    return () => {
      clearInterval(timerInterval.current)
    }
  }, [])

  useImperativeHandle(ref, () => ({ show, hide, setTimer }))

  return (
    <View ref={modalContainerRef} style={styles.ModalContainer} pointerEvents={'box-none'}>
      <SwipeModal
        ref={breakModalRef}
        showHeader={false}
        inOutAnimation={'fade'}
        animationDuration={75}
        backdropColor={colors.transparent}
        modalStyle={styles.ModalBackdropContainer}
        containerStyle={styles.Modal}
      >
        <View style={styles.TimerContainer} >
          <View style={styles.BreakModal}>
            <View style={styles.BreakContainer}>
              <Icon name={'table-break'} size={16} color={colors.palette.white} />
              <TextInput ref={headerRef} style={styles.BreakLabel} editable={false} underlineColorAndroid={null}/>
            </View>
            <View style={styles.FlexRow}>
              <CustomSvg.Svg width="28" height="39" style={styles.SVGLabel}>
                <CustomSvg.Defs>
                  <CustomSvg.LinearGradient id="grad1" x1="0" y1="0" x2="0" y2="1">
                    <CustomSvg.Stop offset="0" stopColor={colors.palette.white} stopOpacity="1" />
                    <CustomSvg.Stop offset="1" stopColor={colors.palette.whiteA0} stopOpacity="1" />
                  </CustomSvg.LinearGradient>
                </CustomSvg.Defs>
                <CustomSvg.Rect x="0" y="0" width="28" rx={'2'} ry={'2'} height="39" fill="url(#grad1)" />
                <View>
                  <TextInput ref={ref => { minutesRef[0] = ref }} style={styles.TimerLabel} editable={false} underlineColorAndroid={null}/>
                </View>
              </CustomSvg.Svg>
              <CustomSvg.Svg width="28" height="39" style={styles.SVGLabel}>
                <CustomSvg.Defs>
                  <CustomSvg.LinearGradient id="grad2" x1="0" y1="0" x2="0" y2="1">
                    <CustomSvg.Stop offset="0" stopColor={colors.palette.white} stopOpacity="1" />
                    <CustomSvg.Stop offset="1" stopColor={colors.palette.whiteA0} stopOpacity="1" />
                  </CustomSvg.LinearGradient>
                </CustomSvg.Defs>
                <CustomSvg.Rect x="0" y="0" width="28" rx={'2'} ry={'2'} height="39" fill="url(#grad2)" />
                <View>
                  <TextInput ref={ref => { minutesRef[1] = ref }} style={styles.TimerLabel} editable={false} underlineColorAndroid={null}/>
                </View>
              </CustomSvg.Svg>
              <View ref={colonRef} style={styles.Colon}>
                <Text style={styles.TimerColon}>:</Text>
              </View>
              <CustomSvg.Svg width="28" height="39" style={styles.SVGLabel}>
                <CustomSvg.Defs>
                  <CustomSvg.LinearGradient id="grad3" x1="0" y1="0" x2="0" y2="1">
                    <CustomSvg.Stop offset="0" stopColor={colors.palette.white} stopOpacity="1" />
                    <CustomSvg.Stop offset="1" stopColor={colors.palette.whiteA0} stopOpacity="1" />
                  </CustomSvg.LinearGradient>
                </CustomSvg.Defs>
                <CustomSvg.Rect x="0" y="0" width="28" height="39" rx={'2'} ry={'2'} fill="url(#grad3)" />
                <View>
                  <TextInput ref={ref => { secondsRef[0] = ref }} style={styles.TimerLabel} editable={false} underlineColorAndroid={null}/>
                </View>
              </CustomSvg.Svg>
              <CustomSvg.Svg width="28" height="39" style={styles.SVGLabel}>
                <CustomSvg.Defs>
                  <CustomSvg.LinearGradient id="grad4" x1="0" y1="0" x2="0" y2="1">
                    <CustomSvg.Stop offset="0" stopColor={colors.palette.white} stopOpacity="1" />
                    <CustomSvg.Stop offset="1" stopColor={colors.palette.whiteA0} stopOpacity="1" />
                  </CustomSvg.LinearGradient>
                </CustomSvg.Defs>
                <CustomSvg.Rect x="0" y="0" width="28" height="39" rx={'2'} ry={'2'} fill="url(#grad4)" />
                <View>
                  <TextInput ref={ref => { secondsRef[1] = ref }} style={styles.TimerLabel} editable={false} underlineColorAndroid={null}/>
                </View>
              </CustomSvg.Svg>
            </View>
          </View>
        </View>
      </SwipeModal>
    </View>
  )
}),
() => true
)
