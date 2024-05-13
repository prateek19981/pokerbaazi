import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any) => StyleSheet.create({
  Container: { width: Device.screenWidth, height: '100%', } as ViewStyle,
  BannerContainer: {
    flex: 1,
    backgroundColor: colors.palette.yellowF7,
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    paddingEnd: 16,
    justifyContent: 'space-between',
  } as ViewStyle,

  SubBannerContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 2 } as ViewStyle,
  Currency: { height: 86, width: 86 } as ViewStyle,
  LeftArrow: { height: 16, width: 16 }as ViewStyle,
  InfoIcon: { height: 12, width: 12 }as ViewStyle,
  BalanceText: { color: colors.palette.black302, fontSize: 28, letterSpacing: 0.07, fontFamily: fonts.bold, paddingBottom: 3 } as TextStyle,
  CoinBalanceContainer: { flexDirection: 'row', marginTop: 4, alignItems: 'center' }as ViewStyle,
  FlexStart: { justifyContent: 'flex-start' } as ViewStyle,
  CoinBalanceText: { color: colors.palette.black302, fontSize: 12, fontFamily: fonts.semibold }as TextStyle,
  GamesEligibleContainer: { flexDirection: 'row', marginTop: 4, alignItems: 'center' } as ViewStyle,
  GamesEligibleText: { color: colors.palette.grey646, fontSize: 9, fontFamily: fonts.regular, lineHeight: 14, marginEnd: 4 }as TextStyle,
  LottieBackground: {
    width: 114,
    height: 114,
    backgroundColor: colors.palette.yellow88,
    borderRadius: 60,
    justifyContent: 'center',
    alignContent: 'center',

  } as ViewStyle,
  LottieContainer: {
    width: 114,
    height: 114,
    position: 'absolute',
    right: 10,
    bottom: -10
  } as ViewStyle,
  LottieView: { width: '100%', height: '100%', transform: [{ rotateY: '180deg' }] }as ViewStyle,
  HeaderButtonTitle: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.semibold,
    paddingVertical: 8,
    paddingHorizontal: 16,

  } as TextStyle,
  HeaderButtonContainer: {
    width: 100,
    marginTop: 12,
    borderRadius: 8,
    backgroundColor: colors.palette.blue04,
    marginLeft: 6,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,
  PlayToText: { color: colors.palette.black212, fontSize: 20, letterSpacing: 0.03, fontFamily: fonts.bold, paddingLeft: 6 } as TextStyle,
  SubNewContainer: {
    justifyContent: 'center',
    paddingRight: 30,
    flex: 1
  } as ViewStyle,
  FaqContainer: { flex: 1, justifyContent: "flex-end", marginTop: 40 } as ViewStyle,
  ScrollViewContainer: { flexGrow: 1 } as ViewStyle,
})
