import React, { FunctionComponent, memo, useCallback, useEffect, useRef, useState } from 'react'
import { Animated, Easing, Text, TouchableWithoutFeedback, View } from 'react-native'
import { PanGestureHandler, State } from 'react-native-gesture-handler'
import { styles } from './swipe-modal.styles'
import { Device } from '@utils'
import { colors } from '@theme'
import { SwipeModalProps } from './swipe-modal.props'

export const SwipeModal: FunctionComponent<SwipeModalProps> = memo(props => {
  const {
    enableSwipe = true,
    inOutAnimation = 'slide',
    title,
    children,
    isVisible,
    horizontal,
    animationOffset = 0,
    animationInDuration,
    animationOutDuration,
    animationDuration = 500,
    showHeader = true,
    backdropColor = colors.palette.black90,
    modalCloseGestureThreshhold = 0,
    containerStyle,
    animatedContainerStyle,
    contentContainerStyle,
    onModalOpening,
    onModalClosing,
    onModalShow,
    onModalHide,
    onBackdropPress,
  } = props
  const maxGestureValue = (horizontal ? Device.screenWidth : Device.screenHeight) / 2 - animationOffset
  const maxGestureAnimationValue = maxGestureValue < 0 ? 0 : maxGestureValue

  const gestureX = useRef(new Animated.Value(maxGestureAnimationValue)).current
  const gestureY = useRef(new Animated.Value(maxGestureAnimationValue)).current

  const scale = useRef(new Animated.Value(0)).current

  const swipeDuration = useRef({
    x: 0,
    y: 0,
  }).current

  const translateInterpolationConfig = useRef({
    inputRange: [0, maxGestureAnimationValue],
    outputRange: [0, maxGestureAnimationValue],
    extrapolate: 'clamp',
  } as Animated.InterpolationConfigType).current

  const opacityInterpolationConfig = useRef({
    inputRange: inOutAnimation === 'slide' ? [0, maxGestureAnimationValue] : [0, 0.8, 1],
    outputRange: inOutAnimation === 'slide' ? [1, 0] : [0, 1, 1],
    extrapolate: 'clamp',
  } as Animated.InterpolationConfigType).current

  const translateX = gestureX.interpolate(translateInterpolationConfig)
  const translateY = gestureY.interpolate(translateInterpolationConfig)

  let opacity
  if (inOutAnimation === 'none') opacity = 1
  else if (inOutAnimation === 'slide') {
    opacity = horizontal
      ? gestureX.interpolate(opacityInterpolationConfig)
      : gestureY.interpolate(opacityInterpolationConfig)
  } else {
    opacity = scale.interpolate(opacityInterpolationConfig)
  }
  console.log('opacity', opacity)

  const handleGestureEvent = useRef(
    Animated.event([{ nativeEvent: { translationX: gestureX, translationY: gestureY } }], { useNativeDriver: true }),
  ).current

  const open = useCallback(() => {
    if (inOutAnimation === 'none') {
      scale.setValue(1)
      onModalShow && onModalShow()
    } else if (inOutAnimation === 'spring') {
      Animated.spring(scale, {
        toValue: 1,
        friction: 6,
        useNativeDriver: true,
      }).start(() => {
        onModalShow && onModalShow()
      })
    } else {
      scale.setValue(1)
      Animated.timing(inOutAnimation === 'slide' ? (horizontal ? gestureX : gestureY) : scale, {
        toValue: inOutAnimation === 'slide' ? 0 : 1,
        duration: animationInDuration || animationDuration,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }).start(() => {
        onModalShow && onModalShow()
      })
    }
  }, [animationDuration, animationInDuration, gestureX, gestureY, horizontal, scale, onModalShow])

  const close = useCallback(() => {
    onModalClosing && onModalClosing()

    if (inOutAnimation === 'none') {
      scale.setValue(0)
    } else {
      scale.setValue(1)

      let toValue
      let duration

      if (inOutAnimation === 'slide') {
        toValue = maxGestureAnimationValue
        duration = horizontal ? swipeDuration.x : swipeDuration.y || animationOutDuration || animationDuration
      } else {
        toValue = animationDuration
        duration = animationOutDuration || animationDuration
      }

      Animated.timing(inOutAnimation === 'slide' ? (horizontal ? gestureX : gestureY) : scale, {
        toValue: toValue,
        duration: duration,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }).start(() => {
        swipeDuration.x = 0
        swipeDuration.y = 0
        scale.setValue(0)
        onModalHide && onModalHide()
      })
    }
  }, [
    animationDuration,
    animationOutDuration,
    gestureX,
    gestureY,
    horizontal,
    maxGestureAnimationValue,
    onModalHide,
    scale,
    swipeDuration
  ])

  const handleGestureStateChange = ({
    nativeEvent: { oldState, translationX, translationY, velocityX, velocityY },
  }) => {
    swipeDuration.x = (maxGestureAnimationValue - translationX) / velocityX
    swipeDuration.x = (maxGestureAnimationValue - translationY) / velocityY

    console.log('swipeDuration.current', swipeDuration)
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
      onModalOpening && onModalOpening()
      open()
    } else {
      onModalClosing && onModalClosing()
      close()
    }
  }, [close, isVisible, onModalClosing, onModalOpening, open])

  return (
    <Animated.View style={[styles.Container, { opacity }]} pointerEvents={!isVisible ? 'none' : 'box-none'}>
      <TouchableWithoutFeedback onPress={onBackdropPress || null}>
        <View style={[styles.ModalBackground, { backgroundColor: backdropColor }]} />
      </TouchableWithoutFeedback>
      <View style={[styles.SubContainer, containerStyle]} pointerEvents={'box-none'}>
        <PanGestureHandler
          onGestureEvent={enableSwipe ? handleGestureEvent : null}
          onHandlerStateChange={enableSwipe ? handleGestureStateChange : null}
        >
          <Animated.View
            style={[
              inOutAnimation === 'slide' && { transform: [horizontal ? { translateX } : { translateY }] },
              animatedContainerStyle,
            ]}
          >
            {showHeader ? <View style={styles.CloseButtonContainer} /> : null}
            <Animated.View
              style={[
                {
                  borderTopLeftRadius: showHeader ? 20 : 0,
                  borderTopRightRadius: showHeader ? 20 : 0,
                  overflow: 'hidden',
                  transform: [{ scale }],
                },
                contentContainerStyle,
              ]}
            >
              {showHeader ? (
                <TouchableWithoutFeedback onPress={close}>
                  <View style={styles.ModalHeaderContainer}>
                    <Text style={styles.ModalHeaderTitle}> {title} </Text>
                  </View>
                </TouchableWithoutFeedback>
              ) : null}
              {children}
            </Animated.View>
          </Animated.View>
        </PanGestureHandler>
      </View>
    </Animated.View>
  )
})
