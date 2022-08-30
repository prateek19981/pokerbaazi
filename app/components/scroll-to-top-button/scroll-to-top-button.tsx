import React from 'react'
import { Animated, View } from 'react-native'
import { IconHeader } from '../icon-header'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { useTheme } from '@theme'
import { makeStyles } from './scroll-to-top-button.styles'
import { Device } from '@utils'
import { BlurView } from '@react-native-community/blur'

interface ScrollToTopButtonProps {
  scrollRef: any
  scrollScale: any
  containerStyle?: any
  useBlurViewForIOS?: boolean
}

export const ScrollToTopButton: React.FunctionComponent<ScrollToTopButtonProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { scrollRef, scrollScale, containerStyle, useBlurViewForIOS = true } = props

  const AnimatedScrollButton = Animated.createAnimatedComponent(Device.isIOS && useBlurViewForIOS ? BlurView : View)

  const scrollStyle = [
    styles.ScrollToTopContainer,
    !(Device.isIOS && useBlurViewForIOS) ? styles.ScrollToTopContainerNonBlur : {},
    containerStyle,
    { transform: [{ scale: scrollScale }] }
  ]

  return (
    <AnimatedScrollButton style={scrollStyle} blurRadius={10} blurAmount={80} blurType={!isDark ? 'extraDark' : 'xlight'}>
      <CustomTouchableOpacity onPress={() => scrollRef?.current?.scrollTo({ x: 0, y: 0, animated: true })}>
        <IconHeader icon={'header-back'} size={34} color={colors.inverseWhiteBlackColor} style={styles.IconBack} />
      </CustomTouchableOpacity>
    </AnimatedScrollButton>
  )
}
