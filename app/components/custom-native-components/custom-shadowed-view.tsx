import React, { ForwardedRef, forwardRef } from 'react'
import { StyleSheet, ViewProps } from 'react-native'
import { ShadowedView } from 'react-native-fast-shadow'
import Reanimated, { AnimatedProps } from 'react-native-reanimated'

import { getShadowStyle } from '@theme'

const ReanimatedShadowedView = Reanimated.createAnimatedComponent(ShadowedView)

const styles = StyleSheet.create({
  Default: getShadowStyle(4),
})

export const CustomShadowedView = forwardRef((props: ViewProps, ref:ForwardedRef<any>) => {
  const { style, ...rest } = props
  return (<ShadowedView ref={ref as any} style={[styles.Default, style]} {...rest} />)
})

export const CustomReanimatedShadowedView = forwardRef((props:AnimatedProps<ViewProps> , ref:ForwardedRef<any>) => {
  const { style, ...rest } = props
  return (<ReanimatedShadowedView ref={ref as any} style={[styles.Default, style]} {...rest} />)
})
