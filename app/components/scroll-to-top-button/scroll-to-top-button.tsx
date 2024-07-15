import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import Reanimated, { useSharedValue } from 'react-native-reanimated'

import { useTheme } from '@theme'
import { animateTiming } from '@utils'

import { IconHeader } from '../icon-header'
import { CustomTouchableOpacity } from '../custom-native-components'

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

  const animatedScrollScale = useSharedValue(0, true)

  const animatedStyle = {
    transform: [{ scale: animatedScrollScale }],
  }

  const show = useRef(() => {
    animateTiming(animatedScrollScale, 1, { duration: TimingConfig.duration })
  }).current

  const hide = useRef(() => {
    animateTiming(animatedScrollScale, 0, { duration: TimingConfig.duration })

  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <Reanimated.View style={animatedStyle}>
      <CustomTouchableOpacity style={[styles.ScrollToTopContainer, containerStyle,]} onPress={onPress}>
        <IconHeader icon={'header-back'} size={34} color={colors.inverseWhiteBlackColor} style={styles.IconBack} />
      </CustomTouchableOpacity>
    </Reanimated.View>
  )
})
