import React, { ForwardedRef, forwardRef } from 'react'
import { StyleSheet, ViewProps } from 'react-native'
import { colors } from '@theme'
import { ShadowedView } from 'react-native-fast-shadow'
import { Device } from '@baazi-games/rn-utils-device'
import Animated from 'react-native-reanimated'

const ReanimatedShadowedView = Animated.createAnimatedComponent(ShadowedView)

const styles = StyleSheet.create({
  Default: {
    shadowColor: colors.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0
    },
    shadowOpacity: Device.isIOS ? 0.1 : 0.05,
    shadowRadius: Device.isIOS ? 8 : 16,
  },
})

export const CustomShadowedView = forwardRef((props: ViewProps, ref:ForwardedRef<any>) => {
  const {
    style,
    ...rest
  } = props
  return (<ShadowedView ref={ref as any} style={[styles.Default, style]} {...rest} />)
})

export const CustomReanimatedShadowedView = forwardRef((props:ViewProps, ref:ForwardedRef<any>) => {
  const {
    style,
    ...rest
  } = props
  return (<ReanimatedShadowedView ref={ref as any} style={[styles.Default, style]} {...rest} />)
})
