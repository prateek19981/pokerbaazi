import React, {
  forwardRef,
  memo,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react'
import {
  Animated,
  Easing,
  Text,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  View,
  ActivityIndicator,
} from 'react-native'
import { PanGestureHandler, State } from 'react-native-gesture-handler'
import { styles } from './swipe-modal.styles'
import { Device } from '@utils'
import { colors } from '@theme'
import { SwipeModalProps } from './swipe-modal.props'

const SWIPE_DISTANCE_MINIMUM = 5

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
    backdropColor = colors.palette.black90,
    modalCloseGestureThreshhold = 0,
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
    tag,
    visibleInitially = false,
    lazy = false,
    renderContent = true,
    keyboardVerticalOffset = 0,
    loaderContainerRef,
    loaderRef,
    loaderSize = 'large',
    loaderColor = colors.palette.grey99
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
  const gestureX = useRef(new Animated.Value(maxGestureAnimationValue)).current
  const gestureY = useRef(new Animated.Value(maxGestureAnimationValue)).current
  const animationDurationRef = useRef(animationDuration)
  const setAnimationDuration = useRef((duration) => { animationDurationRef.current = duration }).current

  const animatedValue = useRef(new Animated.Value(visibleInitially ? 1 : 0)).current

  const swipeDuration = useRef({
    x: 0,
    y: 0,
  }).current

  const translateInterpolationConfig = useRef({
    inputRange: isReversed ? [maxGestureAnimationValue, 0] : [0, maxGestureAnimationValue],
    outputRange: isReversed ? [maxGestureAnimationValue, 0] : [0, maxGestureAnimationValue],
    extrapolate: 'clamp',
  } as Animated.InterpolationConfigType).current

  const getOpacityInterpolationConfig = useRef(() => {
    const animationConfig = {
      inputRange: [0, 1],
      outputRange: [0, 1],
      extrapolate: 'clamp',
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
    return animationConfig as Animated.InterpolationConfigType
  }).current

  const opacityInterpolationConfig = useRef(getOpacityInterpolationConfig()).current

  const translateX = gestureX.interpolate(translateInterpolationConfig)
  const translateY = gestureY.interpolate(translateInterpolationConfig)

  let opacity
  if (isSlide) {
    opacity = horizontal
      ? gestureX.interpolate(opacityInterpolationConfig)
      : gestureY.interpolate(opacityInterpolationConfig)
  } else {
    opacity = animatedValue.interpolate(opacityInterpolationConfig)
  }

  const handleGestureEvent = useRef(
    Animated.event([{ nativeEvent: { translationX: gestureX, translationY: gestureY } }], { useNativeDriver: true }),
  ).current

  const show = useCallback(() => {
    if (!_isVisible.current) {
      _isVisible.current = true
      containerRef.current && containerRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
      onModalOpening && onModalOpening()

      // NOTE: requestAnimationFrame call is required to eliminate janky fade-in animation.
      requestAnimationFrame(() => {
        if (inOutAnimation === 'none') {
          animatedValue.setValue(1)
          onModalShow && onModalShow()
        } else if (isSlide) {
          Animated.spring(horizontal ? gestureX : gestureY, {
            toValue: 0,
            useNativeDriver: true,
            stiffness: 1000,
            damping: 500,
            mass: 3,
            overshootClamping: true,
            restDisplacementThreshold: 0.01,
            restSpeedThreshold: 0.01,
          }).start(() => {
            onModalShow && onModalShow()
          })
        } else if (isSpring) {
          Animated.spring(animatedValue, {
            toValue: 1,
            friction: 6,
            useNativeDriver: true,
          }).start(() => {
            onModalShow && onModalShow()
          })
        } else {
          Animated.timing(animatedValue, {
            toValue: 1,
            duration: animationInDuration || animationDurationRef.current,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }).start(() => {
            onModalShow && onModalShow()
          })
        }
      })
    }
  }, [animationDurationRef.current, animationInDuration, gestureX, gestureY, horizontal, animatedValue, onModalShow, onModalOpening])

  const hide = useCallback(() => {
    if (_isVisible.current) {
      _isVisible.current = false
      onModalClosing && onModalClosing()

      // NOTE: requestAnimationFrame call is required to eliminate janky fade-out animation.
      requestAnimationFrame(() => {
        if (inOutAnimation === 'none') {
          animatedValue.setValue(0)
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
          Animated.timing(isSlide ? (horizontal ? gestureX : gestureY) : animatedValue, {
            toValue: toValue,
            duration: duration,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }).start(() => {
            // animatedValue.setValue(0)
            if (!isSameReference || !backdropPressed.current) {
              onModalHide && onModalHide()
            }
            backdropPressed.current = false
            containerRef.current && containerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
          })
        }
      })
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
          (horizontal && translationX < modalCloseGestureThreshhold) ||
          (!horizontal && translationY < modalCloseGestureThreshhold)
        ) {
          hide()
        } else {
          show()
        }
      } else {
        if (
          (horizontal && translationX > modalCloseGestureThreshhold) ||
          (!horizontal && translationY > modalCloseGestureThreshhold)
        ) {
          hide()
        } else {
          show()
        }
      }
    }
  }

  useEffect(() => {
    isVisible ? show() : hide()
  }, [isVisible])

  useImperativeHandle(ref, () => ({ show, hide, setAnimationDuration }))

  const handleOnBackdropPress = useRef(() => {
    backdropPressed.current = true
    onBackdropPress()
  }).current

  return (
    <View ref={containerRef} style={[styles.Container, modalStyle, visibleInitially && { opacity: 1 }]}>
      <TouchableWithoutFeedback onPress={(onBackdropPress && handleOnBackdropPress) || null}>
        <Animated.View style={[styles.ModalBackground, { backgroundColor: backdropColor, opacity }]} />
      </TouchableWithoutFeedback>

      <SubContainer behavior={'padding'} style={[styles.SubContainer, containerStyle]} pointerEvents={'box-none'} keyboardVerticalOffset={keyboardVerticalOffset}>
        <PanGestureHandler
          // activeOffsetX={[-SWIPE_DISTANCE_MINIMUM, SWIPE_DISTANCE_MINIMUM]}
          // failOffsetY={[-SWIPE_DISTANCE_MINIMUM, SWIPE_DISTANCE_MINIMUM]}
          onGestureEvent={isSlide && enableSwipe ? handleGestureEvent : null}
          onHandlerStateChange={isSlide && enableSwipe ? handleGestureStateChange : null}
        >
          <Animated.View
            style={[
              isSlide && { transform: [horizontal ? { translateX } : { translateY }] },
              inOutAnimation === 'fade' && { opacity },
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
                },
                isSpring && { transform: [{ scale: animatedValue }] },
                contentContainerStyle,
              ]}
            >
              {showHeader ? (
                <TouchableWithoutFeedback onPress={hide}>
                  <View style={styles.ModalHeaderContainer}>
                    <Text style={styles.ModalHeaderTitle}> {title} </Text>
                  </View>
                </TouchableWithoutFeedback>
              ) : null}
              {(!lazy || renderContent) ? children
                : null
              }
              <View ref={loaderContainerRef} style={[styles.LoaderContainer, loaderContainerStyle]}>
                <ActivityIndicator ref={loaderRef} style={loaderStyle} size={loaderSize} color={loaderColor} animating={false}/>
              </View>
            </Animated.View>
          </Animated.View>
        </PanGestureHandler>

      </SubContainer>
    </View>
  )
}))
