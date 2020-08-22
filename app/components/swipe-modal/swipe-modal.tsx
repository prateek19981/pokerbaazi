import React, { FunctionComponent, memo, useEffect, useRef, useState } from 'react'
import { Animated, Easing, Modal, Text, TouchableWithoutFeedback, View } from 'react-native'
import { PanGestureHandler, State } from 'react-native-gesture-handler'
import { styles } from './swipe-modal.styles'
import { Device } from '@utils'
import { colors } from '@theme'
import { SwipeModalProps } from './swipe-modal.props'
import { SafeAreaView } from 'react-native-safe-area-context'

export const SwipeModal: FunctionComponent<SwipeModalProps> = memo(props => {
  const {
    enableSwipe = true,
    title,
    children,
    isVisible,
    onBackdropPress,
    horizontal,
    onModalHide,
    animationOffset = 0,
    animationDuration = 500,
    showHeader = true,
    backdropColor = colors.palette.black90,
    modalCloseGestureThreshhold = 150,
    containerStyle,
    onModalOpening,
  } = props
  const maxGestureAnimationValue = (horizontal ? Device.screenWidth : Device.screenHeight) - animationOffset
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

  const open = () => {
    setShowModal(true)
    scale.setValue(1)
    Animated.timing(horizontal ? gestureX : gestureY, {
      toValue: 0,
      duration: animationDuration,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true,
    }).start()
  }

  const close = () => {
    Animated.timing(horizontal ? gestureX : gestureY, {
      toValue: maxGestureAnimationValue,
      duration: animationDuration,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true,
    }).start(() => {
      scale.setValue(0)
      setShowModal(false)
      onModalHide && onModalHide()
    })
  }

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
      close()
    }
  }, [isVisible])

  return (
    <Modal visible={showModal} transparent={true}>
      <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
        <Animated.View
          style={[{ flex: 1, justifyContent: 'center', opacity, backgroundColor: backdropColor }, containerStyle]}
        >
          <TouchableWithoutFeedback onPress={onBackdropPress}>
            <View style={styles.ModalBackground} />
          </TouchableWithoutFeedback>
          <PanGestureHandler
            onGestureEvent={enableSwipe ? handleGestureEvent : null}
            onHandlerStateChange={enableSwipe ? handleGestureStateChange : null}
          >
            <Animated.View style={{ transform: [horizontal ? { translateX } : { translateY }] }}>
              {showHeader ? <View style={styles.CloseButtonContainer} /> : null}
              <View
                style={{
                  borderTopLeftRadius: showHeader ? 20 : 0,
                  borderTopRightRadius: showHeader ? 20 : 0,
                  overflow: 'hidden',
                }}
              >
                {showHeader ? (
                  <TouchableWithoutFeedback onPress={close}>
                    <View style={styles.ModalHeaderContainer}>
                      <Text style={styles.ModalHeaderTitle}> {title} </Text>
                    </View>
                  </TouchableWithoutFeedback>
                ) : null}
                <View style={styles.ModalContainer}>
                  <View>{children}</View>
                </View>
              </View>
            </Animated.View>
          </PanGestureHandler>
        </Animated.View>
      </SafeAreaView>
    </Modal>
  )
})
