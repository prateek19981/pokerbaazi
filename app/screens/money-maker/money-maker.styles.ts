import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const styles = StyleSheet.create({
  BannerImage: {
    width: Device.windowWidth,
    height: Device.windowWidth * 0.555,
  } as ImageStyle,

  CountDownContainer: {
    width: Device.windowWidth - 32,
    borderRadius: 8,
    marginLeft: 16,
    paddingVertical: 12,
    backgroundColor: colors.palette.black174,
    flexDirection: 'row',
    marginTop: 16,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  BraceletLottie: {
    height: 30,
    width: 62,
  } as ImageStyle,

  CountDownNumber: {
    color: colors.palette.goldE8,
    fontSize: 20,
    lineHeight: 24,
    fontFamily: fonts.bold,
    marginLeft: 4,
  } as TextStyle,

  CountDownText: {
    color: colors.palette.goldF5D,
    fontSize: 14,
    lineHeight: 16,
    fontFamily: fonts.semibold,
    marginLeft: 4,
  } as TextStyle,

  FlatListContainer: {
    paddingBottom: 32,
  } as ViewStyle,

})
