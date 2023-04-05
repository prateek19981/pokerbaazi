import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import { Animated, View } from 'react-native'

import { useTheme } from '@theme'

import { IconHeader } from '../icon-header'
import { AnimationType, CustomPressable } from '../custom-native-components'

import { makeStyles } from './scroll-to-top-button.styles'

export interface ScrollToTopButtonRef {
  hide: () => void
  show: () => void
}

interface ScrollToTopButtonProps {
  containerStyle?: any
  onPress: FunctionType
  ref: Ref<ScrollToTopButtonRef>
}

const TimingConfig = { duration: 400 }

export const ScrollToTopButton = forwardRef((props:ScrollToTopButtonProps, ref: Ref<ScrollToTopButtonRef>) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { containerStyle, onPress } = props

  const scrollRef = useRef(null)
  const animatedScrollScale = useRef(new Animated.Value(0)).current

  const animatedStyle = {
    transform: [{ scale: animatedScrollScale }],
  }

  const show = useRef(() => {
    Animated.timing(animatedScrollScale, {
      toValue: 1,
      duration: TimingConfig.duration,
      useNativeDriver: true
    }).start()
  }).current

  const hide = useRef(() => {
    Animated.timing(animatedScrollScale, {
      toValue: 0,
      duration: TimingConfig.duration,
      useNativeDriver: true
    }).start()
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <CustomPressable animationType={AnimationType.OPACITY} useRn={true} onPress={onPress} style={animatedStyle}>
      <View ref={scrollRef} style={[
        styles.ScrollToTopContainer,
        styles.ScrollToTopContainerNonBlur,
        containerStyle,
      ]}>
        <IconHeader icon={'header-back'} size={34} color={colors.inverseWhiteBlackColor} style={styles.IconBack} />
      </View>
    </CustomPressable>
  )
})
