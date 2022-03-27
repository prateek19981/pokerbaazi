import React, { ReactElement, useRef } from 'react'
import { Animated, PanResponder, View } from 'react-native'
import { makeStyles } from './scrollable-item.style'
import { useTheme } from '@theme'

interface ScrollableItemProps {
  children: ReactElement
  optionElement: ReactElement
  maxScrollWidth?: number
  onTouch?: () => void
}

export const ScrollableItem: React.FunctionComponent<ScrollableItemProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { maxScrollWidth = 100 } = props
  const isSwiped = useRef(false)
  const translateX = useRef(new Animated.Value(0)).current

  const onReleaseOrTerminate = useRef((evt, gestureState) => {
    const { dx } = gestureState
    if (Math.abs(dx) <= 5) {
      props?.onTouch()
    }
    let toValue = 0
    if (!isSwiped.current && Math.abs(translateX._value) > (maxScrollWidth / 2)) {
      toValue = -1 * maxScrollWidth
      isSwiped.current = true
    }

    Animated.timing(translateX, {
      toValue: toValue,
      duration: 100,
      useNativeDriver: false
    }).start(() => {
      if (translateX._value === 0) {
        isSwiped.current = false
      }
    })
  }).current

  const onMove = useRef((evt, gestureState) => {
    const { dx } = gestureState
    if (dx < 0) {
      if (Math.abs(dx) <= maxScrollWidth) {
        Animated.spring(translateX, {
          toValue: dx,
          useNativeDriver: false,
        }).start()
      }
    } else if (isSwiped.current) {
      Animated.spring(translateX, {
        toValue: dx,
        useNativeDriver: false,
      }).start()
    }
  }).current

  const panResponder = React.useMemo(() => PanResponder.create({
    onStartShouldSetPanResponderCapture: evt => false,
    onMoveShouldSetPanResponderCapture: evt => true,
    onShouldBlockNativeResponder: evt => false,
    onMoveShouldSetPanResponder: evt => false,
    onPanResponderTerminationRequest: () => true,
    onStartShouldSetPanResponder: (evt, gestureState) => true,
    onPanResponderMove: onMove,
    onPanResponderRelease: onReleaseOrTerminate,
    onPanResponderTerminate: onReleaseOrTerminate,
  }), [])

  return (
    <View>
      <Animated.View{...panResponder.panHandlers} style={[styles.Container, { transform: [{ translateX }] }]}>
        {props.children}
      </Animated.View>
      <View style={[styles.BelowButton, { width: maxScrollWidth }]}>
        {props.optionElement}
      </View>
    </View>
  )
}
