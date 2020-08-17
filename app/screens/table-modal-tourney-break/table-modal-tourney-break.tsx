import React, { FunctionComponent as Component, useEffect, useRef, useState } from 'react'
import { View, Text, TouchableOpacity, Dimensions, Animated } from 'react-native'
import Modal from 'react-native-modal'
import { styles } from './table-modal-tourney-break.styles'
import { useObserver } from 'mobx-react-lite'
import Break from './assets/break.svg'
import { Svg, Rect, Defs, LinearGradient, Stop } from 'react-native-svg'
import { colors } from '../../theme'

export interface ModalTournamentBreakProps {
  onClose?: () => void
  breakTime?: number
  addOnBreak?: boolean
  route?: any
  visible: boolean
  toggleModal: () => void
}

export const TableModalTourneyBreak: Component<ModalTournamentBreakProps> = ({
  onClose,
  breakTime = 5,
  addOnBreak = true,
  ...props
}) => {
  let timerInterval

  const [timerValues, setTimerValues] = useState(breakTime * 60)
  const colonOpacity = useRef(new Animated.Value(0)).current
  const anim = Animated.loop(
    Animated.sequence([
      Animated.timing(
        colonOpacity,
        {
          toValue: 1,
          delay: 800,
          duration: 200,
          useNativeDriver: true
        }
      ),
      Animated.timing(
        colonOpacity,
        {
          toValue: 0,
          delay: 800,
          duration: 200,
          useNativeDriver: true
        }
      ),
    ]),
    {}
  )

  const timerInMin =
    Math.floor(timerValues / 60).toString().length === 1
      ? '0' + Math.floor(timerValues / 60).toString()
      : Math.floor(timerValues / 60).toString()

  const timerInSec =
    (timerValues % 60).toString().length === 1 ? '0' + (timerValues % 60).toString() : (timerValues % 60).toString()

  useEffect(() => {
    if (timerValues > 0) {
      timerInterval = setTimeout(() => {
        setTimerValues(prevState => prevState - 1)
      }, 1000)
    }
    return () => {
      clearTimeout(timerInterval)
    }
  }, [timerValues])


  return useObserver(() => (
    <Modal
      backdropColor={colors.palette.black99}
      useNativeDriver={false}
      isVisible={props.visible}
      backdropOpacity={0}
      backdropTransitionOutTiming={0}
      swipeDirection={['down']}
      scrollOffset={10}
      propagateSwipe={true}
      hideModalContentWhileAnimating={true}
      onModalWillShow={() => anim.start()}
      onSwipeComplete={() => {
        console.log('start')
        props.toggleModal()
      }}
      onBackdropPress={() => {
        // stopAnimation()
        props.toggleModal()
      }}
      style={styles.Modal}
    >
      <View
        style={[
          styles.TimerContainer,
          {
            justifyContent: addOnBreak ? 'flex-end' : 'center',
            marginBottom: addOnBreak ? 120 : 150,
          },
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
              <Break />
              <Text style={styles.BreakLabel}>{addOnBreak ? 'ADD-ON BREAK' : 'BREAK'}</Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
              }}
            >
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
              <Animated.View style={{ alignItems: 'center', justifyContent: 'center', opacity: colonOpacity }}>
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
    </Modal>
  ))
}
