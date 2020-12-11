import React, { forwardRef, memo, useEffect, useImperativeHandle, useRef } from 'react'
import { ModalTournamentBreakProps } from './poker-modal-tourney-break.props'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'
import { styles } from './poker-modal-tourney-break.styles'
import { SwipeModal } from '@components'
import { Defs, LinearGradient, Rect, Stop, Svg } from 'react-native-svg'
import { colors, Icon } from '@theme'

export const PokerModalTourneyBreak = memo(forwardRef((props: ModalTournamentBreakProps, ref) => {
  const { table } = props

  const timerInterval = useRef(null)
  const breakModalRef = useRef(null)
  const breakTime = useRef(0)
  const isAddOn = useRef(false).current

  const minutesRef = useRef<Array<TextInput>>([]).current
  const secondsRef = useRef<Array<TextInput>>([]).current
  const headerRef = useRef<TextInput>(null)
  const colonRef = useRef<View>(null)
  const addOnButtonRef = useRef<View>(null)
  const mainContentRef = useRef<View>(null)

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
    breakModalRef.current && breakModalRef.current.hide()
    clearInterval(timerInterval.current)
    table.setShowTourneyBreak(false)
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
    // breakTime.current = data.time
    // setTimerValue(data.time * 60)
    // changeTimerValue()

    if (table.gameAddOn) {
      addOnButtonRef.current.setNativeProps({ display: 'flex' })
    } else {
      addOnButtonRef.current.setNativeProps({ display: 'none' })
    }

    if (data.isAddOn) {
      headerRef.current.setNativeProps({ text: 'ADD-ON BREAK' })
    } else {
      headerRef.current.setNativeProps({ text: 'BREAK' })
    }
  }

  const show = (data) => {
    breakModalRef.current.show()
    setData(data)
  }

  const timeReset = () => {
    clearInterval(timerInterval.current)
    setTimerValue(breakTime.current * 60)
  }

  const getUserAddOnAvailability = () => {
    table.getUserAddOnAvailability()
  }

  useEffect(() => {
    return () => {
      clearInterval(timerInterval.current)
    }
  }, [])

  useImperativeHandle(ref, () => ({ show, hide, setTimer }))

  return (
    <SwipeModal
      ref={breakModalRef}
      showHeader={false}
      inOutAnimation={'fade'}
      animationDuration={75}
      backdropColor={colors.transparent}
      style={{ zIndex: 4 }}
      containerStyle={styles.Modal}
    >
      <View ref={mainContentRef} style={styles.TimerContainer} >
        <Svg width="219" height="84">
          <Defs>
            <LinearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={colors.palette.black46} stopOpacity="1" />
              <Stop offset="1" stopColor={colors.palette.black22} stopOpacity="1" />
            </LinearGradient>
          </Defs>
          <Rect rx={'4'} ry={'4'} x="0" y="0" width="219" height="84" strokeWidth="0" stroke={colors.palette.black} fill="url(#grad)" />
          <View style={styles.BreakModal}>
            <View style={styles.BreakContainer}>
              <Icon name={'table-break'} size={16} color={colors.palette.white} />
              <TextInput ref={headerRef} style={styles.BreakLabel} editable={false} underlineColorAndroid={null}/>
            </View>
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
                  <TextInput ref={ref => { minutesRef[0] = ref }} style={styles.TimerLabel} editable={false} underlineColorAndroid={null}/>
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
                  <TextInput ref={ref => { minutesRef[1] = ref }} style={styles.TimerLabel} editable={false} underlineColorAndroid={null}/>
                </View>
              </Svg>
              <View ref={colonRef} style={styles.Colon}>
                <Text style={styles.TimerColon}>:</Text>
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
                  <TextInput ref={ref => { secondsRef[0] = ref }} style={styles.TimerLabel} editable={false} underlineColorAndroid={null}/>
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
                  <TextInput ref={ref => { secondsRef[1] = ref }} style={styles.TimerLabel} editable={false} underlineColorAndroid={null}/>
                </View>
              </Svg>
            </View>
          </View>
        </Svg>
      </View>

      <View ref={addOnButtonRef} style={styles.AddOnButtonContainer}>
        <TouchableOpacity activeOpacity={0.6} style={styles.AddOnButton} onPress={getUserAddOnAvailability}>
          <Text style={styles.AddOnButtonText}>Add on</Text>
        </TouchableOpacity>
      </View>

    </SwipeModal>
  )
}))
