import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  LowSuccessRateImage: {
    position: 'absolute',
    height: 15,
    width: 15,
    top: -5,
    left: -5
  } as ImageStyle,

  RecommendedContainer: {
    paddingHorizontal: 16,
    backgroundColor: colors.cardViewBackgroundColor,
    marginVertical: 8,
  } as ViewStyle,

  RecommendedItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  } as ViewStyle,

  RecommendedIconContainer: {
    borderRadius: 8,
    padding: 10,
    borderColor: isDark ? colors.palette.grey41 : colors.palette.whiteD3,
    borderWidth: isDark ? 0.6 : 1,
    height: 40,
    width: 42,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  RecommendedText: {
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.grayB7 : colors.inverseBlackWhiteColor,
    marginHorizontal: 12,
    fontSize: 14,
    flex: 1
  } as TextStyle,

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
    borderRadius: 8
  } as ViewStyle,

  BanksWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,

  WalletIconContainer: {
    height: 40,
    width: 40,
    flex: 1,
    borderRadius: 8,
    borderColor: isDark ? colors.palette.grey41 : colors.palette.whiteD3,
    borderWidth: isDark ? 0.6 : 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
  } as ViewStyle,

  NetBankingIconContainer: {
    flex: 1,
    height: 40,
    width: 40,
    borderRadius: 8,
    borderColor: isDark ? colors.palette.grey41 : colors.palette.whiteD3,
    borderWidth: isDark ? 0.6 : 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  WalletsIconContainer: {
    height: 40,
    width: 40,
    borderRadius: 8,
    borderColor: isDark ? colors.palette.grey41 : colors.palette.whiteD3,
    borderWidth: isDark ? 0.6 : 1,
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
    marginBottom: 10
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
    marginTop: 4,
    fontSize: 8,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  Border: {
    height: 3,
    color: colors.palette.whiteD3,
  } as ViewStyle,

  ViewAllTextContainer: {
    alignSelf: 'center',
    padding: 5,
  },

  ViewAllText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.whiteEA : colors.palette.blue04,
    paddingHorizontal: 10,
  } as TextStyle,

  UpiIconContainer: {
    width: 90,
    height: 40,
    borderRadius: 8,
    borderColor: isDark ? colors.palette.greyEE : colors.palette.whiteD3,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    marginBottom: 10,
  } as ViewStyle,

  DashContainer: {
    flexDirection: 'row',
    overflow: 'hidden',
    marginVertical: 5,
  } as ViewStyle,

  Dash: {
    height: 1,
    width: 5,
    backgroundColor: isDark ? colors.palette.grey41 : colors.palette.whiteD3,
    marginRight: 3
  } as ViewStyle,

  Note: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: isDark ? colors.palette.whiteEA : colors.palette.greyD4D,
    marginRight: 15,
    paddingRight: 16
  } as TextStyle,

  OptionName: {
    fontFamily: fonts.regular,
    fontSize: 8,
    color: isDark ? colors.palette.greyF1 : colors.inverseBlackWhiteColor,
  } as TextStyle,

  OptionNameUpi: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle
})
