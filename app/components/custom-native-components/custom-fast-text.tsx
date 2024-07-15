import { Text, FastTextProps } from 'react-native-fast-text'
import React from 'react'
import { StyleSheet } from 'react-native'
import Reanimated, {AnimatedProps} from 'react-native-reanimated'

import { fonts } from '@theme'

const styles = StyleSheet.create({
  Default: {
    fontFamily: fonts.regular,
  },
})

export const CustomFastText = (props: FastTextProps) => {
  const { style, allowFontScaling= false, ...rest } = props
  return <Text style={[styles.Default, style]} ellipsizeMode={'tail'}  allowFontScaling={allowFontScaling} {...rest} />
}

export const CustomReanimatedFastText = (props: AnimatedProps<FastTextProps>) => {
  const { style, allowFontScaling= false, ...rest } = props
  return <Reanimated.Text style={[styles.Default, style]} ellipsizeMode={'tail'} allowFontScaling={allowFontScaling} {...rest} />
}
