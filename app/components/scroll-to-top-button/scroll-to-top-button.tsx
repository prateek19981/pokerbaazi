import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import { View } from 'react-native'
import { BlurView } from '@react-native-community/blur'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'

import { useTheme } from '@theme'
import { Device } from '@utils'

import { IconHeader } from '../icon-header'
import { CustomTouchableOpacity } from '../custom-native-components'

import { makeStyles } from './scroll-to-top-button.styles'

export interface ScrollToTopButtonRef {
  hide: () => void
  show: () => void
}

interface ScrollToTopButtonProps {
  containerStyle?: any
  useBlurViewForIOS?: boolean
  onPress: FunctionType
  ref: Ref<ScrollToTopButtonRef>
}

const TimingConfig = { duration: 400 }

export const ScrollToTopButton: React.FunctionComponent<ScrollToTopButtonProps> = forwardRef((props, ref: Ref<ScrollToTopButtonRef>) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { containerStyle, useBlurViewForIOS = true, onPress } = props
  const scrollRef = useRef(null)
  const animatedScrollScale = useSharedValue(0)

  const animatedScrollStyle = useAnimatedStyle(() => {
    const scale = animatedScrollScale.value
    return { transform: [{ scale }] }
  })

  const ScrollButton = Device.isIOS && useBlurViewForIOS ? BlurView : View

  const scrollStyle = [
    styles.ScrollToTopContainer,
    !(Device.isIOS && useBlurViewForIOS) ? styles.ScrollToTopContainerNonBlur : {},
    containerStyle
  ]

  const show = () => {
    animatedScrollScale.value = withTiming(1, TimingConfig)
  }

  const hide = () => {
    animatedScrollScale.value = withTiming(0, TimingConfig)
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <Animated.View style={animatedScrollStyle}>
      <ScrollButton ref={scrollRef} style={scrollStyle} blurAmount={80} blurType={!isDark ? 'extraDark' : 'xlight'}>
        <CustomTouchableOpacity onPress={onPress}>
          <IconHeader icon={'header-back'} size={34} color={colors.inverseWhiteBlackColor} style={styles.IconBack} />
        </CustomTouchableOpacity>
      </ScrollButton>
    </Animated.View>
  )
})
