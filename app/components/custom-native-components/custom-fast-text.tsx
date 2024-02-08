import { Text, FastTextProps } from 'react-native-fast-text'
import React from 'react'
import { StyleSheet } from 'react-native'
import { fonts } from '@theme'

Text.defaultProps = Text.defaultProps || {}
Text.defaultProps.allowFontScaling = false

const styles = StyleSheet.create({
  Default: {
    fontFamily: fonts.regular,
  },
})

export const CustomFastText = (props: FastTextProps) => {
  const { style, ...rest } = props
  return <Text style={[styles.Default, style]} {...rest} />
}
