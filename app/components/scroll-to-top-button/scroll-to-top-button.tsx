import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import { View } from 'react-native'
import { BlurView } from '@react-native-community/blur'

import { useTheme } from '@theme'
import { Device } from '@utils'

import { IconHeader } from '../icon-header'
import { CustomPressable } from '../custom-native-components'

import { makeStyles } from './scroll-to-top-button.styles'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { animateTiming } from '../../screens/poker-tables/poker-table-view-new/blocks'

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

export const ScrollToTopButton = forwardRef((props:ScrollToTopButtonProps, ref: Ref<ScrollToTopButtonRef>) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { containerStyle, useBlurViewForIOS = true, onPress } = props

  const scrollRef = useRef(null)
  const animatedScrollScale = useSharedValue(0)

  const ScrollButton = Device.isIOS && useBlurViewForIOS ? BlurView : View

  const scrollStyle = [
    styles.ScrollToTopContainer,
    !(Device.isIOS && useBlurViewForIOS) ? styles.ScrollToTopContainerNonBlur : {},
    containerStyle,
  ]

  const animatedScrollStyle = useAnimatedStyle(() => {
    return { transform: [{ scale: animatedScrollScale.value }] }
  })

  const show = useRef(() => {
    animateTiming(animatedScrollScale, 1, TimingConfig)
  }).current

  const hide = useRef(() => {
    animateTiming(animatedScrollScale, 0, TimingConfig)
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <Animated.View style={animatedScrollStyle}>
      <ScrollButton ref={scrollRef} style={scrollStyle} blurAmount={80} blurType={!isDark ? 'extraDark' : 'xlight'}>
        <CustomPressable animated={true} onPress={onPress}>
          <IconHeader icon={'header-back'} size={34} color={colors.inverseWhiteBlackColor} style={styles.IconBack} />
        </CustomPressable>
      </ScrollButton>
    </Animated.View>
  )
})
