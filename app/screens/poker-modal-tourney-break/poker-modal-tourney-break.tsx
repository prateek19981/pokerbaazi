import React, { FunctionComponent as Component, memo, useEffect, useRef, useState } from 'react'
import { Animated, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './poker-modal-tourney-break.styles'
import { useObserver } from 'mobx-react-lite'
import { Defs, LinearGradient, Rect, Stop, Svg } from 'react-native-svg'
import { ModalTournamentBreakProps } from './poker-modal-tourney-break.props'
import { colors, Icon } from '@theme'
import { SwipeModal } from '@components'

export const PokerModalTourneyBreak: Component<ModalTournamentBreakProps> = memo(props => {
  const { visible, onCloseModal, breakTime = 5, addOnBreak = true } = props

  const [timerValues, setTimerValues] = useState(breakTime * 60)
  const colonOpacity = useRef(new Animated.Value(0)).current
  const timerInterval = useRef(null)

  const timerInMin =
    Math.floor(timerValues / 60).toString().length === 1
      ? '0' + Math.floor(timerValues / 60).toString()
      : Math.floor(timerValues / 60).toString()

  const timerInSec =
    (timerValues % 60).toString().length === 1 ? '0' + (timerValues % 60).toString() : (timerValues % 60).toString()

  const changeTimerValue = () => {
    let value = breakTime * 60 * 2
    let hideColon = false
    if (value > 0) {
      timerInterval.current = setInterval(() => {
        if (value === 0) {
          onCloseModal && onCloseModal()
          clearInterval(timerInterval.current)
        } else {
          value--
          if (hideColon) {
            colonOpacity.setValue(0)
            setTimerValues(value / 2)
          } else {
            colonOpacity.setValue(1)
          }
          hideColon = !hideColon
        }
      }, 500)
    }
  }

  const timeReset = () => {
    clearInterval(timerInterval.current)
    setTimerValues(breakTime * 60)
  }

  useEffect(() => {
    if (visible) {
      setTimerValues(breakTime * 60)
      changeTimerValue()
    } else {
      clearInterval(timerInterval.current)
    }
  }, [breakTime, visible])
  useEffect(() => {
    return () => {
      clearInterval(timerInterval.current)
    }
  }, [])

  return useObserver(() => (
    <SwipeModal
      isVisible={props.visible}
      onBackdropPress={() => {
        onCloseModal && onCloseModal()
        timeReset()
      }}
      onModalHide={() => {
        onCloseModal && onCloseModal()
        timeReset()
      }}
      showHeader={false}
      containerStyle={styles.Modal}
      inOutAnimation={'fade'}
      animationDuration={75}
    >
      <View
        style={[
          styles.TimerContainer,
          addOnBreak ? styles.BreakFE : styles.BreakCR,
          addOnBreak ? styles.MR120 : styles.MR150,
        ]}
      >
        <Svg width="219" height="84">
          <Defs>
            <LinearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={colors.palette.black46} stopOpacity="1" />
              <Stop offset="1" stopColor={colors.palette.black22} stopOpacity="1" />
            </LinearGradient>
          </Defs>
          <Rect
            rx={'4'}
            ry={'4'}
            x="0"
            y="0"
            width="219"
            height="84"
            strokeWidth="0"
            stroke={colors.palette.black}
            fill="url(#grad)"
          />
          <View style={styles.BreakModal}>
            <View style={styles.BreakContainer}>
              <Icon name={'table-break'} size={16} color={colors.palette.white} />
              <Text style={styles.BreakLabel}>{addOnBreak ? 'ADD-ON BREAK' : 'BREAK'}</Text>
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
                  <Text style={styles.TimerLabel}>{timerInMin[0]}</Text>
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
                  <Text style={styles.TimerLabel}>{timerInMin[1]}</Text>
                </View>
              </Svg>
              <Animated.View style={[styles.Colon, { opacity: colonOpacity }]}>
                <Text style={styles.TimerColon}>:</Text>
              </Animated.View>
              <Svg width="28" height="39" style={styles.SVGLabel}>
                <Defs>
                  <LinearGradient id="grad3" x1="0" y1="0" x2="0" y2="1">
                    <Stop offset="0" stopColor={colors.palette.white} stopOpacity="1" />
                    <Stop offset="1" stopColor={colors.palette.whiteA0} stopOpacity="1" />
                  </LinearGradient>
                </Defs>
                <Rect x="0" y="0" width="28" height="39" rx={'2'} ry={'2'} fill="url(#grad3)" />
                <View>
                  <Text style={styles.TimerLabel}>{timerInSec[0]}</Text>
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
                  <Text style={styles.TimerLabel}>{timerInSec[1]}</Text>
                </View>
              </Svg>
            </View>
          </View>
        </Svg>
      </View>
      {addOnBreak ? (
        <View style={styles.AddOnButtonContainer}>
          <TouchableOpacity activeOpacity={0.3} style={styles.AddOnButton}>
            <Text style={styles.AddOnButtonText}>Add-on</Text>
          </TouchableOpacity>
        </View>
      ) : null}
    </SwipeModal>
  ))
})
