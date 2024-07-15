import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any) => StyleSheet.create({
  ParentContainerStyle: {
    backgroundColor: colors.screenBackgroundColorHigh,
    flex: 1,
    paddingBottom: Device.insetBottom

  } as ViewStyle,

  SubContainer: {
    flexGrow: 1,
  },

  BannerContainer: {
    backgroundColor: colors.palette.blue67,
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingEnd: 16,
    justifyContent: 'space-between',
    height: 134,
    borderBottomRightRadius: 16,
    borderBottomLeftRadius: 16,

  } as ViewStyle,

  SubBannerContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 2, } as ViewStyle,
  CashMoneyIcon: { width: 72, height: 73 } as ImageStyle,
  BalanceText: { color: colors.palette.white, fontSize: 28, letterSpacing: 0.07, fontFamily: fonts.bold } as TextStyle,
  CoinBalanceContainer: { flexDirection: 'row', marginTop: 4, alignItems: 'center', }as ViewStyle,

  CoinBalanceText: { color: colors.palette.greyD3D, fontSize: 12, fontFamily: fonts.semibold }as TextStyle,
  GamesEligibleContainer: { flexDirection: 'row', marginTop: 4, alignItems: 'center' } as ViewStyle,
  GamesEligibleText: { color: colors.palette.grey646, fontSize: 9, fontFamily: fonts.regular, lineHeight: 14, marginEnd: 4 }as TextStyle,
  PineAppleBackground: {
    width: 82,
    height: 108,
    right: 10,
  } as ViewStyle,
  PineApple: { width: '100%', height: '100%' }as ImageStyle,
  ArrowIcon: {
    width: 20,
    height: 20,
    paddingRight: 8,
  },
  titleStyle: {
    fontSize: 11,
    lineHeight: 16,
  },

  headerStyle: { marginStart: 8, alignItems: 'flex-start' },
  headerImageStyle: { transform: [{ rotate: '-90deg' }], width: 20, height: 20 },
  listMarginTop: { marginTop: 10 },
  TimerContainer: { zIndex: -1, position: 'relative', top: -12 } as ViewStyle,
})
