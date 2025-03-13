import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  AnimationImageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  AnimationImage: {
    width: 24,
    height: 24
  } as ImageStyle,

  AnimationCount: {
    marginLeft: 4,
    fontSize: 14,
    lineHeight: 24,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle
})
