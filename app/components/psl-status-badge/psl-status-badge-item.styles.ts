import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  BadgeView: {
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 24
  } as ViewStyle,

  AnnouncedBadge: {
    backgroundColor: colors.palette.blueEFF6
  } as ViewStyle,

  PlayingBadge: {
    backgroundColor: colors.palette.blue06
  } as ViewStyle,

  LiveBadge: {
    backgroundColor: colors.palette.redC16
  } as ViewStyle,

  PlayedBadge: {
    backgroundColor: colors.palette.blueEFF6
  } as ViewStyle,

  FinishedBadge: {
    backgroundColor: colors.palette.grayF6
  } as ViewStyle,

  RegisteredBadge: {
    backgroundColor: colors.palette.green036
  } as ViewStyle,

  BadgeText: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.medium
  } as TextStyle,

  WhiteText: {
    color: colors.palette.white
  } as TextStyle,

  BlueText: {
    color: colors.palette.blue06
  } as TextStyle,

  SkyBlueText: {
    color: colors.palette.blue7BB
  } as TextStyle,

  GreyText: {
    color: colors.palette.greyDA
  } as TextStyle
})
