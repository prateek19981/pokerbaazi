import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  ItemContainer: {
    backgroundColor: colors.palette.white,
    padding: 16
  } as ViewStyle,

  BgImageContainer: {
    ...StyleSheet.absoluteFillObject,
    bottom: 46
  } as ImageStyle,

  SpacedCenteredRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  TitleContainer: {
    marginTop: 12,
    marginBottom: 24
  } as ViewStyle,

  DateView: {
    borderRadius: 20,
    backgroundColor: colors.palette.blueEFF6,
    paddingHorizontal: 10,
    paddingVertical: 2.5
  } as ViewStyle,

  DateText: {
    fontFamily: fonts.semibold,
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.blue044
  } as TextStyle,

  Title: {
    fontFamily: fonts.bold,
    fontSize: 16,
    color: colors.palette.black00
  } as TextStyle,

  Description: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.grey5B5,
    marginTop: 4
  } as TextStyle,

  CardImage: {
    width: 64,
    height: 52,
    marginLeft: 4
  } as ImageStyle,

  ButtonStyle: {
    backgroundColor: colors.palette.blue04,
    borderRadius: 8,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  ButtonText: {
    fontFamily: fonts.medium,
    color: colors.palette.white,
    fontSize: 14,
    lineHeight: 16
  } as TextStyle
})
