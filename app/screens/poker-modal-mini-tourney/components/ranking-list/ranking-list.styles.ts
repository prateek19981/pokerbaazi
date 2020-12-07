import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ListHeader: {
    flexDirection: 'row',
    height: 30,
    backgroundColor: colors.palette.black46,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  RankHeader: {
    flex: 0.2,
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 11,
    fontFamily: fonts.regular,
    lineHeight: 13,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle,

  NameHeader: {
    flex: 0.55,
    paddingLeft: 10,
    justifyContent: 'center',
    fontSize: 11,
    fontFamily: fonts.regular,
    lineHeight: 13,
    color: colors.palette.white,
  } as TextStyle,

  ChipHeader: {
    flex: 0.25,
    justifyContent: 'center',
    alignItems: 'center',
    paddingRight: 10,
    fontSize: 11,
    fontFamily: fonts.regular,
    lineHeight: 13,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle,

  HeaderText: {
    fontSize: 11,
    fontFamily: fonts.regular,
    lineHeight: 13,
    color: colors.palette.white,
  } as TextStyle,

  BountyHeader: {
    flex: 0.2,
    justifyContent: 'center',
    alignItems: 'center',
    paddingRight: 10,
    fontSize: 11,
    fontFamily: fonts.regular,
    lineHeight: 13,
    color: colors.palette.white,
    textAlign: 'center'
  } as ViewStyle,

  ListContainer: {
    backgroundColor: colors.palette.black2F
  } as ViewStyle,

  RankLabel: {
    flex: 0.2,
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 14,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  BountyLabel: {
    flex: 0.2,
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 14,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  UsernameLabel: {
    flex: 0.55,
    fontSize: 12,
    paddingLeft: 10,
    fontFamily: fonts.regular,
    lineHeight: 14,
    color: colors.palette.white,
  } as TextStyle,

  WalletLabel: {
    flex: 0.25,
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 14,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle,

  SubContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 40,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.palette.black45,
    backgroundColor: colors.palette.black2F,
  } as ViewStyle,

  TACenter: {
    textAlign: 'center',
  } as ViewStyle,

  PL15: {
    paddingLeft: 15,
  } as ViewStyle,

  PL10: {
    paddingLeft: 10,
  } as ViewStyle,

  PB35: {
    paddingBottom: 35,
  } as ViewStyle,

  EmptyList: {
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.palette.white,
    marginVertical: 30,
  } as ViewStyle,
})
