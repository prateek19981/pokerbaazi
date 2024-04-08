import { Text, FastTextProps } from 'react-native-fast-text'
import React from 'react'
import { StyleSheet } from 'react-native'
import { fonts } from '@theme'
import Reanimated from 'react-native-reanimated'

Text.defaultProps = Text.defaultProps || {}
Text.defaultProps.allowFontScaling = false

const styles = StyleSheet.create({
  Default: {
    fontFamily: fonts.regular,
  },
})

export const CustomFastText = (props: FastTextProps) => {
  const { style, ...rest } = props
  return <Text ellipsizeMode='tail' style={[styles.Default, style]} {...rest} />
}

export const CustomReanimatedFastText = (props: FastTextProps) => {
  const { style, ...rest } = props
  return <Reanimated.Text style={[styles.Default, style]} {...rest} />
}
