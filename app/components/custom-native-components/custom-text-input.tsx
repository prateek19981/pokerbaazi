import React, { ForwardedRef, forwardRef } from 'react'
import { StyleSheet, TextInput, TextInputProps } from 'react-native'
import Reanimated from 'react-native-reanimated'

import { fonts } from '@theme'

const styles = StyleSheet.create({
  Default: {
    padding: 0,
    fontFamily: fonts.regular,
  },
})

export const CustomTextInput = forwardRef((props: TextInputProps, ref:ForwardedRef<TextInput>) => {
  const { style, allowFontScaling= false, ...rest } = props
  return <TextInput style={[styles.Default, style]} ref={ref} allowFontScaling={allowFontScaling} {...rest} />
})

export const CustomReanimatedTextInput = Reanimated.createAnimatedComponent(CustomTextInput)
