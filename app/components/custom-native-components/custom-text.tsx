import React, { ForwardedRef, forwardRef } from 'react'
import { Animated, StyleSheet, Text, TextProps } from 'react-native'
import { fonts } from '@theme'
import AnimatedProps = Animated.AnimatedProps

const styles = StyleSheet.create({
  Default: {
    fontFamily: fonts.regular,
  },
})

export const CustomText = forwardRef((props: TextProps, ref:ForwardedRef<Text>) => {
  const { style, ...rest } = props
  return <Text style={[styles.Default, style]} ref={ref} {...rest} />
})

export const CustomAnimatedText = forwardRef((props: AnimatedProps<TextProps>, ref:ForwardedRef<Text>) => {
  const { style, ...rest } = props
  return <Animated.Text style={[styles.Default, style]} ref={ref} {...rest} />
})
