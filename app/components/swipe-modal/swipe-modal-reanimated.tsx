import React, { forwardRef, memo, useCallback, useEffect, useImperativeHandle, useRef } from 'react'
import { ActivityIndicator, KeyboardAvoidingView, TouchableWithoutFeedback, View } from 'react-native'

import { Device, PanGestureHandler, State } from '@utils'
import { colors } from '@theme'

import { CustomText } from '../custom-native-components'

import { ModalAnimation, SwipeModalProps } from './swipe-modal.props'
import { styles } from './swipe-modal.styles'
import Reanimated, { Extrapolate, interpolate, useAnimatedGestureHandler, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { animateSpring, animateTiming } from '../../screens/poker-tables/poker-table-view-new/blocks'
import { Logger } from '@baazi-games/rn-services-logger'

const AnimatedView = Reanimated.createAnimatedComponent(View)

export const SwipeModalReanimated = memo(forwardRef((props: SwipeModalProps, ref) => {
  const {
    enableSwipe = true,
    inOutAnimation = ModalAnimation.SLIDE,
    title,
    children,
    isVisible,
    slideDirection = 'bottom',
    animationOffset = 0,
    animationInDuration,
    animationOutDuration,
    animationDuration = 250,
    showHeader = true,
    backdropColor = colors.palette.black0090,
    modalCloseGestureThreshold = 0,
    modalStyle,
    containerStyle,
    animatedContainerStyle,
    contentContainerStyle,
    loaderContainerStyle,
    loaderStyle,
    onModalOpening,
    onModalClosing,
    onModalShow,
    onModalHide,
    onBackdropPress,
    avoidKeyboard,
    visibleInitially = false,
    lazy = false,
    renderContent = true,
    keyboardVerticalOffset = 0,
    loaderContainerRef,
    loaderRef,
    loaderSize = 'large',
    loaderColor = colors.palette.grey99,
    headerContainerStyle,
    tag = "UNKNOWN_MODAL"
  } = props
  const horizontal = slideDirection === 'left' || slideDirection === 'right'
  const isReversed = slideDirection === 'left' || slideDirection === 'top'
  const isSlide = inOutAnimation === 'slide'
  const isSpring = inOutAnimation === 'spring'
  const isSameReference = onModalHide === onBackdropPress

  const SubContainer = avoidKeyboard ? KeyboardAvoidingView : View

  const maxGestureValue = (horizontal ? Device.screenWidth : Device.screenHeight) / 2 - animationOffset
  const maxGestureAnimationValue = maxGestureValue < 0 ? 0 : isReversed ? -maxGestureValue : maxGestureValue

  const _isVisible = useRef<boolean>(false)
  const backdropPressed = useRef<boolean>(false)
  const containerRef = useRef<View>(null)
  const gestureX = useSharedValue(maxGestureAnimationValue)
  const gestureY = useSharedValue(maxGestureAnimationValue)
  const animationDurationRef = useRef(animationDuration)
  const setAnimationDuration = useRef((duration) => { animationDurationRef.current = duration }).current

  const animatedValue = useSharedValue(visibleInitially ? 1 : 0)

  const swipeDuration = useRef({ x: 0, y: 0 }).current

  const translateInterpolationConfig = useRef({
    inputRange: isReversed ? [maxGestureAnimationValue, 0] : [0, maxGestureAnimationValue],
    outputRange: isReversed ? [maxGestureAnimationValue, 0] : [0, maxGestureAnimationValue],
    extrapolate: Extrapolate.CLAMP,
  }).current

  const getOpacityInterpolationConfig = useRef(() => {
    const animationConfig = {
      inputRange: [0, 1],
      outputRange: [0, 1],
      extrapolate: Extrapolate.CLAMP,
    }
    switch (inOutAnimation) {
      case ModalAnimation.SLIDE: {
        if (isReversed) {
          animationConfig.inputRange = [maxGestureAnimationValue, 0]
          animationConfig.outputRange = [0, 1]
        } else {
          animationConfig.inputRange = [0, maxGestureAnimationValue]
          animationConfig.outputRange = [1, 0]
        }
        break
      }
      case ModalAnimation.SPRING: {
        animationConfig.inputRange = [0, 0.8, 1]
        animationConfig.outputRange = [0, 1, 1]
        break
      }
      case ModalAnimation.FADE: {
        break
      }
    }
    return animationConfig
  }).current

  const opacityInterpolationConfig = useRef(getOpacityInterpolationConfig()).current

  const translateStyle = useAnimatedStyle(() => {
    const translateX = interpolate(gestureX.value, translateInterpolationConfig.inputRange, translateInterpolationConfig.outputRange, translateInterpolationConfig.extrapolate)
    const translateY = interpolate(gestureY.value, translateInterpolationConfig.inputRange, translateInterpolationConfig.outputRange, translateInterpolationConfig.extrapolate)

    return { transform: [horizontal ? { translateX } : { translateY }] }
  })

  const opacityStyle = useAnimatedStyle(() => {
    let opacity
    if (isSlide) {
      opacity = horizontal
        ? interpolate(gestureX.value, opacityInterpolationConfig.inputRange, opacityInterpolationConfig.outputRange, opacityInterpolationConfig.extrapolate)
        : interpolate(gestureY.value, opacityInterpolationConfig.inputRange, opacityInterpolationConfig.outputRange, opacityInterpolationConfig.extrapolate)
    } else {
      opacity = interpolate(animatedValue.value, opacityInterpolationConfig.inputRange, opacityInterpolationConfig.outputRange, opacityInterpolationConfig.extrapolate)
    }
    return { opacity }
  })

  const animatedStyle = useAnimatedStyle(() => {
    return { transform: [{ scale: animatedValue.value }] }
  })

  const handleGestureEvent = useAnimatedGestureHandler({
    onActive: (event, _) => {
      gestureX.value = event.translationX
      gestureY.value = event.translationY
    },
  })

  const show = useCallback(async () => {
    Logger.info(tag, 'show', inOutAnimation)
    if (!_isVisible.current) {
      _isVisible.current = true
      containerRef.current && containerRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
      onModalOpening && onModalOpening()

      if (inOutAnimation === ModalAnimation.NONE) {
        animatedValue.value = 1
      } else if (inOutAnimation === ModalAnimation.SLIDE) {
        await animateTiming(horizontal ? gestureX : gestureY, 0, {
          duration: animationInDuration || animationDurationRef.current
        })
      } else if (inOutAnimation === ModalAnimation.SPRING) {
        await animateSpring(animatedValue, 1, {})
      } else {
        await animateTiming(animatedValue, 1, {
          duration: animationInDuration || animationDurationRef.current
        })
      }
      onModalShow && onModalShow()
    }
  }, [animationDurationRef.current, animationInDuration, gestureX, gestureY, horizontal, animatedValue, onModalShow, onModalOpening])

  const hide = useCallback(async () => {
    Logger.info(tag, 'hide', inOutAnimation)
    if (_isVisible.current) {
      _isVisible.current = false
      onModalClosing && onModalClosing()

      if (inOutAnimation === ModalAnimation.NONE) {
        animatedValue.value = 0
        if (!isSameReference) {
          onModalHide && onModalHide()
        }
        backdropPressed.current = false
        containerRef.current && containerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
      } else {
        let toValue
        let duration

        if (isSlide) {
          toValue = maxGestureAnimationValue
          duration = (horizontal ? swipeDuration.x : swipeDuration.y) || animationOutDuration || animationDurationRef.current
          swipeDuration.x = 0
          swipeDuration.y = 0
        } else {
          toValue = 0
          duration = animationOutDuration || animationDurationRef.current
        }

        await animateTiming(isSlide ? (horizontal ? gestureX : gestureY) : animatedValue, toValue, { duration })
        if (!isSameReference || !backdropPressed.current) {
          onModalHide && onModalHide()
        }
        backdropPressed.current = false
        containerRef.current && containerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
      }
    }
  }, [
    animationDurationRef.current,
    animationOutDuration,
    gestureX,
    gestureY,
    horizontal,
    maxGestureAnimationValue,
    onModalHide,
    animatedValue,
    swipeDuration,
    onModalClosing
  ])

  const handleGestureStateChange = ({
    nativeEvent: { oldState, translationX, translationY, velocityX, velocityY },
  }) => {
    swipeDuration.x = Math.abs(velocityX ? (maxGestureAnimationValue - translationX) / velocityX : 0) * 1000
    swipeDuration.y = Math.abs(velocityY ? (maxGestureAnimationValue - translationY) / velocityY : 0) * 1000

    swipeDuration.x = swipeDuration.x > 250 ? 250 : swipeDuration.x
    swipeDuration.y = swipeDuration.y > 250 ? 250 : swipeDuration.y

    if (oldState === State.ACTIVE) {
      if (isReversed) {
        if (
          (horizontal && translationX < modalCloseGestureThreshold) ||
          (!horizontal && translationY < modalCloseGestureThreshold)
        ) {
          hide()
        } else {
          show()
        }
      } else {
        if (
          (horizontal && translationX > modalCloseGestureThreshold) ||
          (!horizontal && translationY > modalCloseGestureThreshold)
        ) {
          hide()
        } else {
          show()
        }
      }
    }
  }

  const handleOnBackdropPress = useCallback(() => {
    backdropPressed.current = true
    onBackdropPress()
  }, [isVisible])

  useEffect(() => {
    isVisible ? show() : hide()
  }, [isVisible])

  useEffect(() => {
    return () => {
      Logger.info(tag, 'DESTROYED')
    }
  }, [])

  useImperativeHandle(ref, () => ({ show, hide, setAnimationDuration }))

  Logger.info(tag, 'RENDER', { renderContent })
  return (
    <View ref={containerRef} style={[styles.Container, modalStyle, visibleInitially && styles.ContainerOpacity]}>
      <TouchableWithoutFeedback onPress={(onBackdropPress && handleOnBackdropPress) || null}>
        <AnimatedView style={[styles.ModalBackground, { backgroundColor: backdropColor }, opacityStyle]} />
      </TouchableWithoutFeedback>

      <SubContainer behavior={'padding'} style={[styles.SubContainer, containerStyle]} pointerEvents={'box-none'} keyboardVerticalOffset={keyboardVerticalOffset}>
        <PanGestureHandler
          onGestureEvent={isSlide && enableSwipe ? handleGestureEvent : null}
          onHandlerStateChange={isSlide && enableSwipe ? handleGestureStateChange : null}
        >
          <AnimatedView
            style={[
              isSlide && translateStyle,
              inOutAnimation === ModalAnimation.FADE && opacityStyle,
              animatedContainerStyle,
            ]}
          >
            {showHeader ? <View style={styles.CloseButtonContainer} /> : null}
            <AnimatedView
              style={[
                showHeader ? styles.ModalHeaderRoundBorder : styles.ModalHeaderBorder,
                isSpring && animatedStyle,
                contentContainerStyle,
              ]}
            >
              {showHeader ? (
                <TouchableWithoutFeedback onPress={hide}>
                  <View style={[styles.ModalHeaderContainer, headerContainerStyle]}>
                    <CustomText style={styles.ModalHeaderTitle}> {title} </CustomText>
                  </View>
                </TouchableWithoutFeedback>
              ) : null}
              {(!lazy || renderContent) ? children : null}
              <View ref={loaderContainerRef} style={[styles.LoaderContainer, loaderContainerStyle]}>
                <ActivityIndicator ref={loaderRef} style={loaderStyle} size={loaderSize} color={loaderColor} animating={false}/>
              </View>
            </AnimatedView>
          </AnimatedView>
        </PanGestureHandler>

      </SubContainer>
    </View>
  )
}))
