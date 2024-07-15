import React, { ForwardedRef, forwardRef } from 'react'
import { Animated, StyleSheet, Text, TextProps } from 'react-native'
import Reanimated from 'react-native-reanimated'
import { fonts } from '@theme'
import AnimatedProps = Animated.AnimatedProps

const styles = StyleSheet.create({
  Default: {
    fontFamily: fonts.regular,
  },
})

export const CustomText = forwardRef((props: TextProps, ref:ForwardedRef<Text>) => {
  const { style, allowFontScaling= false, ...rest } = props
  return <Text style={[styles.Default, style]} ref={ref} allowFontScaling={allowFontScaling} {...rest} />
})

export const CustomAnimatedText = forwardRef((props: AnimatedProps<TextProps>, ref:ForwardedRef<Text>) => {
  const { style, allowFontScaling= false, ...rest } = props
  return <Animated.Text style={[styles.Default, style]} allowFontScaling={allowFontScaling} ref={ref} {...rest} />
})

const ReanimatedText = Reanimated.createAnimatedComponent(Text)
export const CustomReanimatedText = forwardRef((props: TextProps, ref:ForwardedRef<Text>) => {
  const { style, allowFontScaling= false, ...rest } = props
  return <ReanimatedText style={[styles.Default, style]} allowFontScaling={allowFontScaling} ref={ref} {...rest} />
})
