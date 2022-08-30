import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  BankImageContainer: {
    alignItems: 'center',
    minWidth: 36,
    height: 67
  } as ViewStyle,

  BankLogo: {
    height: 36,
    width: 36
  } as ImageStyle,

  BankNameText: {
    marginVertical: 7,
    fontSize: 12,
    lineHeight: 17,
    fontFamily: fonts.regular,
    color: colors.palette.grey8F,
    position: 'absolute',
    bottom: 0,
    textAlign: 'center',
    width: Device.screenWidth / 4,
  } as TextStyle,

  NetBankingContainer: {
    backgroundColor: colors.cardViewBackgroundColor,
    paddingTop: 12,
    paddingLeft: 20,
    paddingRight: 15,
    paddingBottom: 10
  } as ViewStyle,

  BanksWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomColor: isDark ? colors.palette.grey41 : colors.palette.greyEB,
    borderBottomWidth: 1,
    paddingRight: 5,
  } as ViewStyle,

  MoreBankWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    alignItems: 'center'
  } as ViewStyle,

  MoreBankText: {
    fontSize: 12,
    lineHeight: 17,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.white : colors.palette.blue67
  } as TextStyle,

  NoteContainer: {
    flexDirection: 'row',
    paddingHorizontal: 5,
    marginTop: 7,
    backgroundColor: isDark ? colors.palette.grey41 : colors.palette.greyF1,
    borderLeftWidth: 2,
    borderLeftColor: colors.palette.goldFB,
    borderRadius: 2,
    alignItems: 'center',
    paddingVertical: 5,
  } as ViewStyle,

  NoteBold: {
    fontFamily: fonts.medium,
    fontSize: 10,
    color: isDark ? colors.palette.whiteEA : colors.palette.greyD4D,
    paddingHorizontal: 5
  } as TextStyle,

  Note: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: isDark ? colors.palette.whiteEA : colors.palette.greyD4D,
    marginRight: 15,
    paddingRight: 16
  } as TextStyle
})
