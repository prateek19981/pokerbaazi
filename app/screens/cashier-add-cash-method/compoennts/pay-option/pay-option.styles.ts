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
    paddingHorizontal: 4,
  } as ViewStyle,

  BanksWrapper: {
    flexDirection: 'row',
  } as ViewStyle,
  WalletIconContainer: {
    height: 40,
    width: 40,
    flex: 1,
    borderRadius: 8,
    borderColor: colors.palette.whiteD3,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
  } as ViewStyle,
  NetBankingIconContainer: {
    // flex: 1,
    height: 40,
    width: 40,
    borderRadius: 8,
    borderColor: colors.palette.whiteD3,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  WalletsIconContainer: {
    height: 40,
    width: 40,
    borderRadius: 8,
    borderColor: colors.palette.whiteD3,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 8,
  },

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

  InternetBanking: {
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 13,
    marginVertical: 5,
  } as ViewStyle,

  BankName: {
    marginVertical: 4,
    fontSize: 8,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  Border: {
    flex: 1,
    color: colors.palette.whiteD3,
    // fontSize: 10,
    width: '100%'
  }as ViewStyle,

  ViewAllTextContainer: {
    alignItems: 'center',
  },

  ViewAllText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.whiteEA : colors.palette.blue04
  }as TextStyle,

  UpiIconContainer: {
    width: 90,
    height: 40,
    borderRadius: 8,
    borderColor: colors.palette.whiteD3,
    // padding: 5,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  } as ViewStyle,

  Note: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: isDark ? colors.palette.whiteEA : colors.palette.greyD4D,
    marginRight: 15,
    paddingRight: 16
  } as TextStyle
})
