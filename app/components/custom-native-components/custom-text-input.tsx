import React, { ForwardedRef, forwardRef } from 'react'
import { Animated, StyleSheet, TextInput, TextInputProps } from 'react-native'
import Reanimated from 'react-native-reanimated'

import { fonts } from '@theme'
import AnimatedProps = Animated.AnimatedProps

const styles = StyleSheet.create({
  Default: {
    fontFamily: fonts.regular,
  },
})

export const CustomTextInput = forwardRef((props: TextInputProps, ref:ForwardedRef<TextInput>) => {
  const { style, ...rest } = props
  return <TextInput style={[styles.Default, style]} ref={ref} {...rest} />
})

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

export const CustomAnimatedTextInput = forwardRef((props: AnimatedProps<TextInputProps>, ref:ForwardedRef<TextInput>) => {
  const { style, ...rest } = props
  return <AnimatedTextInput style={[styles.Default, style]} ref={ref} {...rest} />
})

export const CustomReanimatedTextInput = Reanimated.createAnimatedComponent(TextInput)
