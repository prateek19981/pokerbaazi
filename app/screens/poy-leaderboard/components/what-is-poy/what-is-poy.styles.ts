import { createStyleSheet, fonts } from '@theme'
import { TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  WhatIsPoy: {
    paddingHorizontal: 16,
    marginVertical: 12
  } as ViewStyle,

  TitleText: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fonts.semibold,
    color: colors.palette.black212,
    paddingBottom: 4
  } as TextStyle,

  SubText: {
    flex: 1,
    marginRight: 10,
    fontSize: 14,
    lineHeight: 20,
    color: colors.palette.black212
  } as TextStyle,

  VideoContainer: {
    marginTop: 16
  } as ViewStyle
}))
