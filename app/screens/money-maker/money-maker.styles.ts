import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts, palette } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.black00
  } as ViewStyle,

  MoneyMakerBanner: {
    height: Device.screenWidth / 1.29
  } as ViewStyle,

  BannerImage: {
    width: Device.windowWidth,
    height: Device.windowWidth * 0.555
  } as ImageStyle,

  HeaderContainerStyle: {
    position: 'absolute',
    top: 0,
    backgroundColor: colors.palette.transparent
  } as ViewStyle,

  ScrollableHeaderStyle: {
    backgroundColor: colors.palette.black00
  } as ViewStyle,

  HeaderTitle: {
    fontSize: 16
  } as TextStyle,

  CountDownContainer: {
    width: Device.windowWidth - 32,
    borderRadius: 8,
    marginLeft: 16,
    paddingVertical: 12,
    backgroundColor: colors.palette.black174,
    flexDirection: 'row',
    marginTop: 16,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  BraceletLottie: {
    height: 30,
    width: 62
  } as ImageStyle,

  CountDownNumber: {
    color: colors.palette.goldE8,
    fontSize: 20,
    lineHeight: 24,
    fontFamily: fonts.bold,
    marginLeft: 4
  } as TextStyle,

  CountDownText: {
    color: colors.palette.goldF5D,
    fontSize: 14,
    lineHeight: 16,
    fontFamily: fonts.semibold,
    marginLeft: 4
  } as TextStyle,

  FlatListContainer: {
    paddingBottom: 32
  } as ViewStyle,

  EmptyCard: {
    width: Device.screenWidth - 32,
    flexGrow: 1,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    borderColor: colors.palette.yellow016,
    backgroundColor: colors.palette.black016,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center'
  } as ViewStyle,

  EmptyCardImage: { height: Device.horizontalScale(162), width: '100%' } as ImageStyle,

  MoneymakerHomeContainer: {
    flexGrow: 1,
    paddingBottom: 60
  } as ViewStyle,

  ListHeaderBanner: { width: Device.screenWidth, height: 96 * WIDTH_SCALE },

  GloryBanner: { width: '100%', height: 222 * WIDTH_SCALE, marginTop: 10, marginBottom: 10 },

  NoWinnerText: { color: palette.white, bottom: 15, fontSize: 10 } as TextStyle,

  MarginZero: { marginTop: 0 } as ViewStyle,
  MarginTop: { marginTop: 16 } as ViewStyle,

  PaddingTop: { paddingTop: -16 } as ViewStyle,

  ShimmerWrapper: {
    backgroundColor: palette.grey08
  } as ViewStyle,

  Shimmer: {
    height: 298,
    width: '100%'
  } as ViewStyle
})
