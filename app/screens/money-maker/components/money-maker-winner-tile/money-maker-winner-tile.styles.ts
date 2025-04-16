import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const styles = StyleSheet.create({
  GoldenContainer: {
    borderWidth: 0.5,
    paddingHorizontal: 16,
    flexDirection: 'row',
    margin: 0.5,
    borderColor: colors.palette.greyBorderE6,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  DefaultUserContainer: {
    borderWidth: 0.5,
    paddingHorizontal: 16,
    flexDirection: 'row',
    borderColor: colors.palette.greyBorderE6,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  BronzeContainer: {
    marginLeft: 12,
    borderWidth: 1,
    flexDirection: 'row',
    backgroundColor: colors.palette.orangeF7,
    borderColor: colors.palette.orangeC6,
    borderRadius: 8,
    alignItems: 'center'
  } as ViewStyle,

  GoldenMedal: {
    height: 28,
    width: 60,
    zIndex: 1,
    alignSelf: 'flex-end',
    right: 0,
    bottom: 12
  } as ImageStyle,

  SilverMedal: {
    height: 32,
    width: 24,
    position: 'absolute',
    zIndex: 1,
    top: -8,
    left: 16
  } as ImageStyle,

  BronzeMedal: {
    height: 23,
    width: 24,
    position: 'absolute',
    zIndex: 1,
    top: -4,
    left: 16
  } as ImageStyle,

  GoldenAvatarRing: {
    height: 52,
    width: 52,
    justifyContent: 'center',
    alignItems: 'center'
  } as ImageStyle,

  OtherUserAvatarRing: {
    height: 52,
    width: 52
  } as ImageStyle,

  SmallAvatarRings: {
    height: 52,
    width: 52,
    marginTop: 16,
    marginLeft: 16,
    alignItems: 'center',
    justifyContent: 'center'
  } as ImageStyle,

  GoldenAvatarContainer: {
    height: 46,
    width: 46,
    borderRadius: 27,
    backgroundColor: colors.palette.black04,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  SmallAvatarContainer: {
    height: 50,
    width: 50,
    borderRadius: 25,
    backgroundColor: colors.palette.black04,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: -1
  } as ViewStyle,

  GoldenAvatarImage: {
    width: 46,
    height: 46
  } as ImageStyle,

  OtherUserAvatarImage: {
    width: 52,
    height: 52
  } as ImageStyle,

  SmallAvatarImage: {
  } as ImageStyle,

  GoldenNameContainer: {
    width: 80,
    height: 20,
    top: -12,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center'
  } as ImageStyle,

  SmallNameContainer: {
    width: 72,
    height: 18,
    top: -10,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center'
  } as ImageStyle,

  GoldenWinnerName: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 14
  } as TextStyle,

  GoldenWinnerLocation: {
    color: colors.palette.greyD3D,
    fontFamily: fonts.regular,
    fontSize: 10
  } as TextStyle,

  SilverWinnerName: {
    color: colors.palette.white,
    fontFamily: fonts.semibold,
    fontSize: 9,
    lineHeight: 12
  } as TextStyle,

  BronzeWinnerName: {
    color: colors.palette.pinkFE,
    fontFamily: fonts.semibold,
    fontSize: 9,
    lineHeight: 12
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
    borderBottomRightRadius: 8
  } as ViewStyle,

  SilverPrizeContainer: {
    backgroundColor: colors.palette.greyDB,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    paddingHorizontal: 8,
    marginTop: 8,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8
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
    borderBottomRightRadius: 8
  } as ViewStyle,

  GoldenPrizeAmount: {
    color: colors.palette.white,
    fontFamily: fonts.semibold,
    fontSize: 16,
    marginLeft: 8
  } as TextStyle,

  SmallPrizeAmount: {
    color: colors.palette.brown76,
    fontFamily: fonts.bold,
    fontSize: 14,
    lineHeight: 16
  } as TextStyle,

  Carousel: { width: Device.screenWidth - 64, alignSelf: 'center',  marginTop: 4 } as ViewStyle,

  List: { marginTop: 16 } as ViewStyle,

  DefaultUserInnerContainer: { flexDirection: 'row', alignItems: 'center' } as ViewStyle,

  DefaultUserNameContainer: { marginVertical: 12, marginLeft: 15 } as ViewStyle,

  DefaultUserPrizeContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 8 } as ViewStyle,

  RupeeIcon: { height: 24,  width: 24, alignSelf: 'center' },

  DealIcon: { position: 'absolute', width: 38, height: 34, top: 0, right: 0 },

  MedalIcon: { height: '100%', width: '100%' },

  DefaultContainerCard: { marginTop: 16 } as ViewStyle,

  AvatarRing: { height: '100%', width: '100%', position: 'absolute', zIndex: 1 } as ImageStyle,

  CardGradientBackground: { position: 'absolute', borderRadius: 12, left: 1, right: 1, top: 1, bottom: 1 } as ViewStyle,

  CardInnerContainer: { borderRadius: 12 } as ViewStyle

})
