import React, { FunctionComponent, memo, useLayoutEffect, useRef } from 'react'
import { View, Text, TouchableWithoutFeedback, TouchableOpacity, Animated } from 'react-native'
import { PanGestureHandler } from 'react-native-gesture-handler'
import { useNavigation } from '@react-navigation/native'
import { ModalStyles as styles } from './modal.styles'
import { Device } from '../../../../utils'

export interface ModalProps {
  title: string
}

const headerShown = false
const useNativeDriver = true
const GESTURE_RESPONSE_DISTANCE_VERTICAL = 50

export const Modal: FunctionComponent<ModalProps> = memo(({ title, children }) => {
  const navigation = useNavigation()
  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown,
      stackAnimation: 'fade',
      stackPresentation: 'transparentModal',
      contentStyle: { backgroundColor: 'rgba(0, 0, 0, 0.15)' },
    })
  })

  const gesture = useRef(new Animated.Value(0)).current
  const open = () => {
    Animated.timing(gesture, {
      toValue: 0,
      useNativeDriver
    }).start()
  }
  const cloes = () => {
    Animated.timing(gesture, {
      toValue: Device.screenHeight,
      useNativeDriver
    }).start(({ finished }) => finished && navigation.goBack())
  }

  const gestureActivationCriteria = () => {
    return {
      maxDeltaX: 15,
      minOffsetY: 5,
      hitSlop: { bottom: GESTURE_RESPONSE_DISTANCE_VERTICAL },
    }

  }
  const handleGestureEvent = Animated.event(
    [{ nativeEvent: { translationY: gesture } }],
    { useNativeDriver }
  )

  const handleGestureStateChange = ({ nativeEvent }) => {
    if (nativeEvent.velocityY <= GESTURE_RESPONSE_DISTANCE_VERTICAL) {
      cloes()
    } else {
      open()
    }
  }

  const translateY = gesture.interpolate({
    inputRange: [0, Device.screenHeight],
    outputRange: [0, Device.screenHeight],
    extrapolate: 'clamp',
  })

  return (
    <View style={styles.ModalStyle}>
      <TouchableWithoutFeedback onPress={() => navigation.goBack()}>
        <View style={styles.ModalBackground} />
      </TouchableWithoutFeedback>
      <PanGestureHandler
        onGestureEvent={handleGestureEvent}
        onHandlerStateChange={handleGestureStateChange}
        {...gestureActivationCriteria()}
      >
        <Animated.View style={{
          transform: [{ translateY }],
        }}>
          <View
            style={styles.CloseButtonContainer}
            hitSlop={styles.HitSlop}
          />
          <View style={styles.ModalContainer}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
            >
              <View style={styles.ModalHeaderContainer}>
                <Text style={styles.ModalHeaderTitle}> { title } </Text>
              </View>
            </TouchableOpacity>
            <View>
              {children}
            </View>
          </View>
        </Animated.View>
      </PanGestureHandler>
    </View>
  )
})
