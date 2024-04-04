import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const styles = StyleSheet.create({
  GoldenContainer: {
    width: Device.windowWidth * 0.267,
    marginLeft: 12,
    borderWidth: 1.2,
    backgroundColor: colors.palette.goldEA,
    borderColor: colors.palette.goldBF,
    borderRadius: 8,
    alignItems: 'center',
  } as ViewStyle,

  SilverContainer: {
    width: Device.windowWidth * 0.244,
    marginLeft: 12,
    borderWidth: 1,
    backgroundColor: colors.palette.greyF2,
    borderColor: colors.palette.gray8C,
    borderRadius: 8,
    alignItems: 'center',
  } as ViewStyle,

  BronzeContainer: {
    width: Device.windowWidth * 0.244,
    marginLeft: 12,
    borderWidth: 1,
    backgroundColor: colors.palette.orangeF7,
    borderColor: colors.palette.orangeC6,
    borderRadius: 8,
    alignItems: 'center',
  } as ViewStyle,

  GoldenMedal: {
    height: 40,
    width: 88,
    position: 'absolute',
    zIndex: 1,
    top: -20,
  } as ImageStyle,

  SilverMedal: {
    height: 24,
    width: 28,
    position: 'absolute',
    zIndex: 1,
    top: -6,
    alignSelf: 'flex-start',
  } as ImageStyle,

  BronzeMedal: {
    height: 22,
    width: 20,
    position: 'absolute',
    zIndex: 1,
    top: -7,
    alignSelf: 'flex-start',
  } as ImageStyle,

  GoldenAvatarRing: {
    height: 54,
    width: 54,
    marginTop: 8,
  } as ImageStyle,

  SmallAvatarRings: {
    height: 50,
    width: 50,
    marginTop: 8,
  } as ImageStyle,

  GoldenAvatarContainer: {
    height: 54,
    width: 54,
    borderRadius: 27,
    backgroundColor: colors.palette.black04,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: -1,
  } as ViewStyle,

  SmallAvatarContainer: {
    height: 50,
    width: 50,
    borderRadius: 25,
    backgroundColor: colors.palette.black04,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: -1,
  } as ViewStyle,

  GoldenAvatarImage: {
    width: 44,
    height: 44,
  } as ImageStyle,

  SmallAvatarImage: {
    width: 42,
    height: 42,
  } as ImageStyle,

  GoldenNameContainer: {
    width: 80,
    height: 20,
    top: -12,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
  } as ImageStyle,

  SmallNameContainer: {
    width: 72,
    height: 18,
    top: -10,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
  } as ImageStyle,

  GoldenWinnerName: {
    color: colors.palette.goldDE,
    fontFamily: fonts.semibold,
    fontSize: 10,
    lineHeight: 12,
  } as TextStyle,

  SilverWinnerName: {
    color: colors.palette.white,
    fontFamily: fonts.semibold,
    fontSize: 9,
    lineHeight: 12,
  } as TextStyle,

  BronzeWinnerName: {
    color: colors.palette.pinkFE,
    fontFamily: fonts.semibold,
    fontSize: 9,
    lineHeight: 12,
  } as TextStyle,

  GoldenPrizeContainer: {
    backgroundColor: colors.palette.goldF5,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    paddingHorizontal: 8,
    width: '100%',
    flex: 1,
    marginTop: 8,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  } as ViewStyle,

  SilverPrizeContainer: {
    backgroundColor: colors.palette.greyDB,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    paddingHorizontal: 8,
    width: '100%',
    marginTop: 8,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  } as ViewStyle,

  BronzePrizeContainer: {
    backgroundColor: colors.palette.pinkEE,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    paddingHorizontal: 8,
    width: '100%',
    marginTop: 8,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  } as ViewStyle,

  GoldenPrizeAmount: {
    color: colors.palette.brown61,
    fontFamily: fonts.bold,
    fontSize: 16,
    lineHeight: 20,
  } as TextStyle,

  SmallPrizeAmount: {
    color: colors.palette.brown76,
    fontFamily: fonts.bold,
    fontSize: 14,
    lineHeight: 16,
  } as TextStyle,

})
