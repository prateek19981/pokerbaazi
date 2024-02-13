import React, { memo } from 'react'
import { View, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { BlurView } from '@react-native-community/blur'
import { darkBlurType, lightBlurType, useTheme } from '@theme'
import { makeStyles } from './screen-header-blur-view.styles'

interface ScreenHeaderBlurViewProps {
  style?: ViewStyle | ViewStyle[]
  blurViewStyle?: ViewStyle | ViewStyle[]
  forceBlur?: boolean
}

const ScreenHeaderBlurViewComponent = (props: ScreenHeaderBlurViewProps) => {

  const { forceBlur = false, style, blurViewStyle } = props
  const showBlur = forceBlur || Device.isIOS
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={[styles.Container, showBlur && styles.ContainerBlur, style]}>
      {showBlur ? <BlurView style={[styles.BlurView, blurViewStyle]} blurAmount={20} blurType={darkBlurType} /> : null}
    </View>
  )
}

export const ScreenHeaderBlurView = memo(ScreenHeaderBlurViewComponent)
