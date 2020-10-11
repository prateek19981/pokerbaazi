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
    isLoader,
    animationOffset = 0,
    fadeInDuration,
    fadeOutDuration,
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
  const scale = useRef(new Animated.Value(1)).current
  const [showModal, setShowModal] = useState(isVisible)
  const translateInterpolationConfig = useRef({
    inputRange: [0, maxGestureAnimationValue],
    outputRange: [0, maxGestureAnimationValue],
    extrapolate: 'clamp',
  } as Animated.InterpolationConfigType).current
  const opacityInterpolationConfig = useRef({
    inputRange: [0, maxGestureAnimationValue],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  } as Animated.InterpolationConfigType).current

  const translateX = gestureX.interpolate(translateInterpolationConfig)
  const translateY = gestureY.interpolate(translateInterpolationConfig)

  const opacity = horizontal
    ? gestureX.interpolate(opacityInterpolationConfig)
    : gestureY.interpolate(opacityInterpolationConfig)

  const handleGestureEvent = useRef(
    Animated.event([{ nativeEvent: { translationX: gestureX, translationY: gestureY } }], { useNativeDriver: true }),
  ).current

  const open = useCallback(() => {
    // scale.setValue(horizontal ? 1 : 0.5)

    setShowModal(true)

    if (horizontal) {
      scale.setValue(1)

      Animated.parallel([
        Animated.timing(horizontal ? gestureX : gestureY, {
          toValue: 0,
          duration: animationDuration,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]).start(() => {
        onModalShow && onModalShow()
      })
    } else {
      if (!isLoader) {
        Animated.parallel([
          Animated.spring(scale, {
            toValue: 1,
            friction: 6,
            useNativeDriver: true,
          }),
          Animated.spring(horizontal ? gestureX : gestureY, {
            toValue: 1,
            friction: 5,
            useNativeDriver: true,
          }),
        ]).start(() => {
          onModalShow && onModalShow()
        })
      } else {
        console.log('in other block')
        scale.setValue(1)
        Animated.parallel([
          Animated.timing(horizontal ? gestureX : gestureY, {
            toValue: 0,
            duration: animationDuration,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ]).start(() => {
          onModalShow && onModalShow()
        })
      }
    }
  }, [animationDuration, fadeInDuration, gestureX, gestureY, horizontal, scale, onModalShow])

  const close = useCallback(() => {

    if (horizontal || isLoader) {
      Animated.timing(horizontal ? gestureX : gestureY, {
        toValue: maxGestureAnimationValue,
        duration: fadeOutDuration || animationDuration,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }).start(() => {
        scale.setValue(0)
        setShowModal(false)
        onModalHide && onModalHide()
      })
    } else {
      Animated.parallel([
        Animated.spring(scale, {
          toValue: 0,
          friction: 6,
          useNativeDriver: true,
        }),
        Animated.spring(horizontal ? gestureX : gestureY, {
          toValue: maxGestureAnimationValue,
          friction: 6,
          useNativeDriver: true,
        }),
      ]).start(() => {
        scale.setValue(0)

        setShowModal(false)

        onModalHide && onModalHide()
      })
    }
  }, [animationDuration, fadeOutDuration, gestureX, gestureY, horizontal, maxGestureAnimationValue, onModalHide, scale])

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
