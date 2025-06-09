import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    paddingHorizontal: 16,
    paddingVertical: 24,
    alignItems: 'center'
  } as ImageStyle,

  HeaderContainer: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    marginBottom: 16
  } as ViewStyle,

  HeaderTicketImg: {
    width: 59,
    height: 36
  } as ImageStyle,

  HeaderTextContainer: {
    marginLeft: 8,
    justifyContent: 'center'
  } as ViewStyle,

  HeaderTitle: {
    fontSize: 16,
    lineHeight: 16,
    fontFamily: fonts.semibold,
    color: colors.palette.black00
  } as TextStyle,

  HeaderSubtitle: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey7C
  } as TextStyle,

  BottomContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 32,
    marginTop: 16
  } as ViewStyle,

  BottomText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    lineHeight: 16,
    color: colors.palette.blue04
  } as TextStyle,

  BottomIcon: {
    width: 24,
    height: 24,
    marginLeft: 4
  } as ImageStyle
})