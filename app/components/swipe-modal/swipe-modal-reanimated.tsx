import React, { forwardRef, memo, useCallback, useEffect, useImperativeHandle, useRef } from 'react'
import { ActivityIndicator, KeyboardAvoidingView, TouchableWithoutFeedback, View } from 'react-native'

import { Device, PanGestureHandler, State } from '@utils'
import { colors } from '@theme'

import { CustomText } from '../custom-native-components'

import { SwipeModalProps } from './swipe-modal.props'
import { styles } from './swipe-modal.styles'
import Reanimated, { Extrapolate, interpolate, useAnimatedGestureHandler, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { animateSpring, animateTiming } from '../../screens/poker-tables/poker-table-view-new/blocks'

const AnimatedView = Reanimated.createAnimatedComponent(View)

export const SwipeModal = memo(forwardRef((props: SwipeModalProps, ref) => {
  const {
    enableSwipe = true,
    inOutAnimation = 'slide',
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
  // const gestureXOld = useRef(new Animated.Value(maxGestureAnimationValue)).current
  // const gestureYOld = useRef(new Animated.Value(maxGestureAnimationValue)).current
  const animationDurationRef = useRef(animationDuration)
  const setAnimationDuration = useRef((duration) => { animationDurationRef.current = duration }).current

  // const animatedValueOld = useRef(new Animated.Value(visibleInitially ? 1 : 0)).current
  const animatedValue = useSharedValue(visibleInitially ? 1 : 0)

  const swipeDuration = useRef({ x: 0, y: 0 }).current

  // const translateInterpolationConfigOld = useRef({
  //   inputRange: isReversed ? [maxGestureAnimationValue, 0] : [0, maxGestureAnimationValue],
  //   outputRange: isReversed ? [maxGestureAnimationValue, 0] : [0, maxGestureAnimationValue],
  //   extrapolate: 'clamp',
  // } as Animated.InterpolationConfigType).current

  const translateInterpolationConfig = useRef({
    inputRange: isReversed ? [maxGestureAnimationValue, 0] : [0, maxGestureAnimationValue],
    outputRange: isReversed ? [maxGestureAnimationValue, 0] : [0, maxGestureAnimationValue],
    extrapolate: Extrapolate.CLAMP,
  }).current

  // const getOpacityInterpolationConfigOld = useRef(() => {
  //   const animationConfig = {
  //     inputRange: [0, 1],
  //     outputRange: [0, 1],
  //     extrapolate: 'clamp',
  //   }
  //   switch (inOutAnimation) {
  //     case 'slide': {
  //       if (isReversed) {
  //         animationConfig.inputRange = [maxGestureAnimationValue, 0]
  //         animationConfig.outputRange = [0, 1]
  //       } else {
  //         animationConfig.inputRange = [0, maxGestureAnimationValue]
  //         animationConfig.outputRange = [1, 0]
  //       }
  //       break
  //     }
  //     case 'spring': {
  //       animationConfig.inputRange = [0, 0.8, 1]
  //       animationConfig.outputRange = [0, 1, 1]
  //       break
  //     }
  //     case 'fade': {
  //       break
  //     }
  //   }
  //   return animationConfig as Animated.InterpolationConfigType
  // }).current

  const getOpacityInterpolationConfig = useRef(() => {
    const animationConfig = {
      inputRange: [0, 1],
      outputRange: [0, 1],
      extrapolate: Extrapolate.CLAMP,
    }
    switch (inOutAnimation) {
      case 'slide': {
        if (isReversed) {
          animationConfig.inputRange = [maxGestureAnimationValue, 0]
          animationConfig.outputRange = [0, 1]
        } else {
          animationConfig.inputRange = [0, maxGestureAnimationValue]
          animationConfig.outputRange = [1, 0]
        }
        break
      }
      case 'spring': {
        animationConfig.inputRange = [0, 0.8, 1]
        animationConfig.outputRange = [0, 1, 1]
        break
      }
      case 'fade': {
        break
      }
    }
    return animationConfig
  }).current

  const opacityInterpolationConfig = useRef(getOpacityInterpolationConfig()).current

  // const translateXOld = gestureX.interpolate(translateInterpolationConfig)
  // const translateYOld = gestureY.interpolate(translateInterpolationConfig)

  const translateStyle = useAnimatedStyle(() => {
    const translateX = interpolate(gestureX.value, translateInterpolationConfig.inputRange, translateInterpolationConfig.outputRange, translateInterpolationConfig.extrapolate)
    const translateY = interpolate(gestureY.value, translateInterpolationConfig.inputRange, translateInterpolationConfig.outputRange, translateInterpolationConfig.extrapolate)

    return { transform: [horizontal ? { translateX } : { translateY }] }
  })

  const opacityStyle = useAnimatedStyle(() => {
    let opacity
    if (isSlide) {
      // opacity = horizontal
      //   ? gestureX.interpolate(opacityInterpolationConfig)
      //   : gestureY.interpolate(opacityInterpolationConfig)
      opacity = horizontal
        ? interpolate(gestureX.value, opacityInterpolationConfig.inputRange, opacityInterpolationConfig.outputRange, opacityInterpolationConfig.extrapolate)
        : interpolate(gestureY.value, opacityInterpolationConfig.inputRange, opacityInterpolationConfig.outputRange, opacityInterpolationConfig.extrapolate)
    } else {
      // opacity = animatedValue.interpolate(opacityInterpolationConfig)
      opacity = interpolate(animatedValue.value, opacityInterpolationConfig.inputRange, opacityInterpolationConfig.outputRange, opacityInterpolationConfig.extrapolate)
    }
    return { opacity }
  })

  const animatedStyle = useAnimatedStyle(() => {
    return { transform: [{ scale: animatedValue.value }] }
  })

  // const handleGestureEvent = useRef(
  //   Animated.event([{ nativeEvent: { translationX: gestureX, translationY: gestureY } }], { useNativeDriver: true }),
  // ).current

  const handleGestureEvent = useAnimatedGestureHandler({
    onStart: (event, ctx) => {},
    onActive: (event, ctx) => {
      gestureX.value = event.translationX
      gestureY.value = event.translationY
    },
    onEnd: (event, ctx) => {},
  })

  const show = useCallback(async () => {
    if (!_isVisible.current) {
      _isVisible.current = true
      containerRef.current && containerRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
      onModalOpening && onModalOpening()

      // NOTE: requestAnimationFrame call is required to eliminate janky fade-in animation.
      // requestAnimationFrame(() => {
      if (inOutAnimation === 'none') {
        // animatedValue.setValue(1)
        animatedValue.value = 1
        onModalShow && onModalShow()
      } else if (isSlide) {
        console.log('isSlide', { horizontal, animationInDuration, animationDurationRef: animationDurationRef.current })
        await animateSpring(horizontal ? gestureX : gestureY, 0, {
          stiffness: 1000,
          damping: 500,
          mass: 3,
          overshootClamping: true,
          restDisplacementThreshold: 0.01,
          restSpeedThreshold: 0.01
        })
        onModalShow && onModalShow()
        // Animated.spring(horizontal ? gestureX : gestureY, {
        //   toValue: 0,
        //   useNativeDriver: true,
        //   stiffness: 1000,
        //   damping: 500,
        //   mass: 3,
        //   overshootClamping: true,
        //   restDisplacementThreshold: 0.01,
        //   restSpeedThreshold: 0.01,
        // }).start(() => {
        //   onModalShow && onModalShow()
        // })
      } else if (isSpring) {
        console.log('isSpring')
        await animateSpring(animatedValue, 1, {})
        onModalShow && onModalShow()
        // Animated.spring(animatedValue, {
        //   toValue: 1,
        //   friction: 6,
        //   useNativeDriver: true,
        // }).start(() => {
        //   onModalShow && onModalShow()
        // })
      } else {
        await animateTiming(animatedValue, 1, {
          duration: animationInDuration || animationDurationRef.current
        })
        onModalShow && onModalShow()
        // Animated.timing(animatedValue, {
        //   toValue: 1,
        //   duration: animationInDuration || animationDurationRef.current,
        //   easing: Easing.inOut(Easing.ease),
        //   useNativeDriver: true,
        // }).start(() => {
        //   onModalShow && onModalShow()
        // })
      }
      // })
    }
  }, [animationDurationRef.current, animationInDuration, gestureX, gestureY, horizontal, animatedValue, onModalShow, onModalOpening])

  const hide = useCallback(async () => {
    console.log('hide', 1)
    if (_isVisible.current) {
      _isVisible.current = false
      onModalClosing && onModalClosing()
      console.log('hide', 2)

      // NOTE: requestAnimationFrame call is required to eliminate janky fade-out animation.
      // requestAnimationFrame(() => {
      if (inOutAnimation === 'none') {
        console.log('hide', 3)
        // animatedValue.setValue(0)
        animatedValue.value = 0
        if (!isSameReference) {
          onModalHide && onModalHide()
        }
        backdropPressed.current = false
        containerRef.current && containerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
      } else {
        console.log('hide', 4, JSON.stringify({
          isSlide,
          horizontal,
          maxGestureAnimationValue,
          swipeDuration
        }, null, 2))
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

        console.log('hide', 4.1, { toValue, duration })

        await animateTiming(isSlide ? (horizontal ? gestureX : gestureY) : animatedValue, toValue, { duration })
        if (!isSameReference || !backdropPressed.current) {
          onModalHide && onModalHide()
        }
        backdropPressed.current = false
        containerRef.current && containerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })

        // Animated.timing(isSlide ? (horizontal ? gestureX : gestureY) : animatedValue, {
        //   toValue,
        //   duration,
        //   easing: Easing.inOut(Easing.ease),
        //   useNativeDriver: true,
        // }).start(() => {
        //   // animatedValue.setValue(0)
        //   if (!isSameReference || !backdropPressed.current) {
        //     onModalHide && onModalHide()
        //   }
        //   backdropPressed.current = false
        //   containerRef.current && containerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
        // })
      }
      // })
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
    console.log('handleGestureStateChange', { oldState, translationX, translationY, velocityX, velocityY })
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

  useImperativeHandle(ref, () => ({ show, hide, setAnimationDuration }))

  return (
    <View ref={containerRef} style={[styles.Container, modalStyle, visibleInitially && styles.ContainerOpacity]}>
      <TouchableWithoutFeedback onPress={(onBackdropPress && handleOnBackdropPress) || null}>
        <AnimatedView style={[styles.ModalBackground, { backgroundColor: backdropColor }, opacityStyle]} />
      </TouchableWithoutFeedback>

      <SubContainer behavior={'padding'} style={[styles.SubContainer, containerStyle]} pointerEvents={'box-none'} keyboardVerticalOffset={keyboardVerticalOffset}>
        <PanGestureHandler
          // activeOffsetX={[-SWIPE_DISTANCE_MINIMUM, SWIPE_DISTANCE_MINIMUM]}
          // failOffsetY={[-SWIPE_DISTANCE_MINIMUM, SWIPE_DISTANCE_MINIMUM]}
          onGestureEvent={isSlide && enableSwipe ? handleGestureEvent : null}
          onHandlerStateChange={isSlide && enableSwipe ? handleGestureStateChange : null}
        >
          <AnimatedView
            style={[
              isSlide && translateStyle,
              inOutAnimation === 'fade' && opacityStyle,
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
