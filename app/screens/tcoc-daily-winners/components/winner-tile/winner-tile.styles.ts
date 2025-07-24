import { colors, fonts, palette } from '@theme'
import { StyleSheet, ViewStyle, TextStyle, ImageStyle } from 'react-native'

export const FeaturedGradientColors: string[] =  [palette.yellowB68E, palette.yellowFFD59, palette.yellowB68E]

export const styles = StyleSheet.create({
  EmptyView: {
    width: 100
  } as ViewStyle,

  Medal: {
    position: 'absolute',
    left: 4,
    top: -4,
    height: 30,
    width: 24,
    resizeMode: 'contain'
  } as ImageStyle,

  Deal: {
    position: 'absolute',
    right: 0,
    top: 0,
    height: 34,
    width: 34,
    resizeMode: 'contain'
  } as ImageStyle,

  WinnerInfoContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  GoldTileContainer: {
    borderColor: colors.palette.brownFBA,
    backgroundColor: colors.palette.brownFFB,
    borderWidth: 1,
    borderRadius: 8,
    minWidth: 96,
    flex: 1,
    height: 138
  } as ViewStyle,

  GoldenAvatarRing: {
    height: 54,
    width: 54
  } as ImageStyle,

  GoldenAvatarContainer: {
    height: 54,
    width: 54,
    borderRadius: 27,
    backgroundColor: colors.palette.black04,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: -1
  } as ViewStyle,

  GoldenAvatarImage: {
    width: 48,
    height: 48
  } as ImageStyle,

  GoldenNameContainer: {
    width: 80,
    height: 20,
    marginTop: -12,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center'
  } as ImageStyle,

  GoldenWinnerName: {
    color: colors.palette.goldDE,
    fontFamily: fonts.semibold,
    fontSize: 10,
    lineHeight: 12
  } as TextStyle,

  GoldenWinnerState: {
    color: colors.palette.greyD3D,
    fontFamily: fonts.semibold,
    fontSize: 8,
    marginTop: 4,
    lineHeight: 10
  } as TextStyle,

  GoldPrizeAmountContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.brownFBA,
    height: 28,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8
  } as ViewStyle,

  GoldPrizeAmount: {
    fontSize: 16,
    fontFamily: fonts.bold,
    color: colors.palette.white
  } as TextStyle,

  SilverTileContainer: {
    borderColor: colors.palette.grey7A7,
    backgroundColor: colors.palette.brownFFB,
    borderWidth: 1,
    borderRadius: 8,
    minWidth: 88,
    flex: 1,
    height: 130
  } as ViewStyle,

  SilverMedal: {
    position: 'absolute'
  } as ViewStyle,

  SilverAvatarRing: {
    height: 50,
    width: 50
  } as ImageStyle,

  SilverAvatarContainer: {
    height: 50,
    width: 50,
    borderRadius: 25,
    backgroundColor: colors.palette.black04,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: -1
  } as ViewStyle,

  SilverAvatarImage: {
    width: 44,
    height: 44
  } as ImageStyle,

  SilverNameContainer: {
    width: 80,
    height: 20,
    marginTop: -12,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center'
  } as ImageStyle,

  SilverWinnerName: {
    color: colors.palette.goldDE,
    fontFamily: fonts.semibold,
    fontSize: 9
  } as TextStyle,

  SilverWinnerState: {
    color: colors.palette.greyD3D,
    fontFamily: fonts.semibold,
    fontSize: 8,
    marginTop: 4,
    lineHeight: 10
  } as TextStyle,

  SilverPrizeAmountContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.greyE9E2,
    height: 28,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8
  } as ViewStyle,

  SilverPrizeAmount: {
    fontSize: 16,
    fontFamily: fonts.bold,
    color: colors.palette.white
  } as TextStyle,

  BronzeTileContainer: {
    borderColor: colors.palette.redBrownAE,
    backgroundColor: colors.palette.brownFFB,
    borderWidth: 1,
    borderRadius: 8,
    minWidth: 88,
    flex: 1,
    height: 130
  } as ViewStyle,

  BronzeMedal: {
    position: 'absolute'
  } as ViewStyle,

  BronzeAvatarRing: {
    height: 50,
    width: 50
  } as ImageStyle,

  BronzeAvatarContainer: {
    height: 50,
    width: 50,
    borderRadius: 25,
    backgroundColor: colors.palette.black04,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: -1
  } as ViewStyle,

  BronzeAvatarImage: {
    width: 44,
    height: 44
  } as ImageStyle,

  BronzeNameContainer: {
    width: 80,
    height: 20,
    marginTop: -12,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center'
  } as ImageStyle,

  BronzeWinnerName: {
    color: colors.palette.goldDE,
    fontFamily: fonts.semibold,
    fontSize: 9
  } as TextStyle,

  BronzeWinnerState: {
    color: colors.palette.greyD3D,
    fontFamily: fonts.semibold,
    fontSize: 8,
    marginTop: 4,
    lineHeight: 10
  } as TextStyle,

  BronzePrizeAmountContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.redAE32,
    height: 28,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8
  } as ViewStyle,

  BronzePrizeAmount: {
    fontSize: 16,
    fontFamily: fonts.bold,
    color: colors.palette.white
  } as TextStyle
})
