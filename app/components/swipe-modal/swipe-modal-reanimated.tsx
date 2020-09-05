import React, { FunctionComponent, memo, useCallback, useEffect, useRef } from 'react'
import { Text, TouchableWithoutFeedback, View } from 'react-native'
import { PanGestureHandler, State } from 'react-native-gesture-handler'
import { useNavigation } from '@react-navigation/native'
import { styles } from './swipe-modal.styles'
import { Device } from '@utils'
import Animated, { block, cond, Easing, eq, event, Extrapolate, set, timing } from 'react-native-reanimated'
import { SwipeModalProps } from './swipe-modal.props'
import { colors } from '@theme'

export const SwipeModalReanimated: FunctionComponent<SwipeModalProps> = memo(props => {
  const {
    title,
    children,
    isVisible,
    onBackdropPress,
    horizontal,
    onModalHide,
    animationOffset = 0,
    animationDuration = 500,
    showHeader = true,
    backdropColor = colors.palette.black10,
    modalCloseGestureThreshhold = 150,
  } = props
  const navigation = useNavigation()
  const maxGestureAnimationValue = (horizontal ? Device.screenWidth : Device.screenHeight) - animationOffset
  const gestureX = useRef(new Animated.Value(maxGestureAnimationValue)).current
  const gestureY = useRef(new Animated.Value(maxGestureAnimationValue)).current
  const scale = useRef(new Animated.Value(1)).current

  const translateInterpolationConfig = useRef({
    inputRange: [0, maxGestureAnimationValue],
    outputRange: [0, maxGestureAnimationValue],
    extrapolate: Extrapolate.CLAMP,
  }).current
  const opacityInterpolationConfig = useRef({
    inputRange: [0, maxGestureAnimationValue],
    outputRange: [1, 0],
    extrapolate: Extrapolate.CLAMP,
  }).current

  const translateX = gestureX.interpolate(translateInterpolationConfig)
  const translateY = gestureY.interpolate(translateInterpolationConfig)

  const opacity = horizontal
    ? gestureX.interpolate(opacityInterpolationConfig)
    : gestureY.interpolate(opacityInterpolationConfig)

  const handleGestureEvent = event([
    {
      nativeEvent: ({ translationX, translationY, state }) =>
        cond(eq(state, State.ACTIVE), block([set(gestureX, translationX), set(gestureY, translationY)])),
    },
  ])

  const open = useCallback(() => {
    scale.setValue(1)
    timing(horizontal ? gestureX : gestureY, {
      toValue: 0,
      duration: animationDuration,
      easing: Easing.inOut(Easing.ease),
    }).start()
  }, [animationDuration, gestureX, gestureY, horizontal, scale])

  const close = useCallback(() => {
    timing(horizontal ? gestureX : gestureY, {
      toValue: maxGestureAnimationValue,
      duration: animationDuration,
      easing: Easing.inOut(Easing.ease),
    }).start(() => {
      scale.setValue(0 as Animated.Adaptable<1>)
      onModalHide && onModalHide()
    })
  }, [animationDuration, gestureX, gestureY, horizontal, maxGestureAnimationValue, onModalHide, scale])

  const handleGestureStateChange = ({ nativeEvent: { oldState, translationX, translationY } }) => {
    if (oldState === State.ACTIVE) {
      if (
        (horizontal && translationX > modalCloseGestureThreshhold) ||
        (!horizontal && translationY > modalCloseGestureThreshhold)
      ) {
        close()
      } else {
        open()
      }
    }
  }

  useEffect(() => {
    if (isVisible) {
      open()
    } else {
      close()
    }
  }, [close, isVisible, open])

  return (
    <Animated.View style={[styles.Container, { opacity, transform: [{ scale }], backgroundColor: backdropColor }]}>
      <TouchableWithoutFeedback onPress={onBackdropPress}>
        <View style={styles.ModalBackground} />
      </TouchableWithoutFeedback>
      <PanGestureHandler onGestureEvent={handleGestureEvent} onHandlerStateChange={handleGestureStateChange}>
        <Animated.View style={{ transform: [horizontal ? { translateX } : { translateY }] }}>
          {showHeader ? <View style={styles.CloseButtonContainer} /> : null}
          {showHeader ? (
            <TouchableWithoutFeedback onPress={close}>
              <View style={styles.ModalHeaderContainer}>
                <Text style={styles.ModalHeaderTitle}> {title} </Text>
              </View>
            </TouchableWithoutFeedback>
          ) : null}
          <View>{children}</View>
        </Animated.View>
      </PanGestureHandler>
    </Animated.View>
  )
})
