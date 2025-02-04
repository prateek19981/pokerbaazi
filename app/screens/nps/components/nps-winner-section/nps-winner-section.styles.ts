import { ImageStyle, StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  WinnersContainer: {
    overflow: 'hidden',
    backgroundColor: colors.palette.black,
    marginBottom: 24,
  } as ViewStyle,

  Header: {
    paddingTop: 16
  } as ViewStyle,

  Title: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fonts.semibold,
    color: colors.palette.greyF2
  } as TextStyle,

  SubTitle: {
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '500',
    fontFamily: fonts.regular,
    color: colors.palette.grey909
  } as TextStyle

})