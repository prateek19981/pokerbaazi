import { Device } from '@baazi-games/rn-utils-device'
import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    width: Device.screenWidth,
    paddingBottom: 24
  } as ViewStyle,

  LottieContainer: {
    position: 'absolute',
    top: -Device.screenWidth * 0.30, // Align to the top
    width: Device.screenWidth,
    alignItems: 'center'
  } as ViewStyle,

  FireLottie: {
    width: '100%',
    height: '140%', // Adjust height dynamically
    aspectRatio: 1 // Maintain the aspect ratio
  } as ImageStyle,

  BGImageTopContainer: {
    backgroundColor: colors.palette.black00
  } as ViewStyle,

  BGImageTopContainerMB: {
    paddingBottom: 16
  } as ViewStyle,

  StateHeroShareBGContainer: {
    width: Device.screenWidth,
    paddingTop: Device.screenWidth * 0.58,
    paddingBottom: Device.screenWidth * 0.10,
    alignSelf: 'center',
    overflow: 'hidden'
  } as ImageStyle,

  WrapContainer: {
    marginHorizontal: 32,
    marginTop: 16,
    backgroundColor: colors.palette.yellow016,
    borderRadius: 16
  },

  FireIconStyle: {
    height: 20,
    width: 17,
    marginRight: 8
  } as ImageStyle,

  LikedValue: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fonts.bold,
    color: colors.palette.white
  } as TextStyle,

  LikedText: {
    marginLeft: 4,
    marginTop: 4,
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.medium,
    color: colors.palette.grayBE
  } as TextStyle,

  LikesRow: {
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  LineStarStyle: {
    height: 10,
    width: 41,
    marginTop: 4,
    marginRight: 8
  } as ImageStyle,

  LineStarEndStyle: {
    height: 10,
    width: 41,
    transform: 'rotate(-180deg)',
    marginTop: 4,
    marginLeft: 8
  } as ImageStyle,

  ShareIconContainer: {
    position: 'absolute',
    top: Device.statusBarHeight,
    height: (Device.isIOS ? 44 : 50),
    alignItems: 'center',
    justifyContent: 'center',
    right: 16,
    zIndex: 1
  } as ViewStyle,

  CrownTopContainer: {
    alignItems: 'center'
  } as ViewStyle,

  CrownContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 104,
    height: 104
  } as ViewStyle,

  CrownImage: {
    position: 'absolute',
    zIndex: 1,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  } as ImageStyle,

  UserIcon: {
    width: 70,
    height: 70
  } as ImageStyle,

  UserRankContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: 16,
    zIndex: 1
  } as ViewStyle,

  UserRank: {
    fontSize: 12,
    fontFamily: fonts.bold,
    lineHeight: 16,
    color: colors.palette.black212
  } as TextStyle,

  UserName: {
    marginTop: 4,
    fontSize: 16,
    fontFamily: fonts.bold,
    lineHeight: 24,
    color: colors.palette.white
  } as TextStyle,

  UserLocation: {
    fontSize: 14,
    fontFamily: fonts.regular,
    lineHeight: 20,
    color: colors.palette.greyA6A
  } as TextStyle,

  UserMedalsContainer: {
    marginTop: 8,
    alignSelf: 'center',
    width: 168,
    height: 44
  } as ImageStyle,

  UserMedalsBGContainer: {
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end'
  } as ImageStyle,

  AvatarMedalsInnerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 8
  } as ViewStyle,

  AvatarMedal: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  AvatarMiddle: {
    paddingHorizontal: 8
  } as ViewStyle,

  AvatarMedalImage: {
    width: 20,
    height: 23
  } as ImageStyle,

  AvatarMedalValue: {
    color: colors.palette.greyD3D,
    fontSize: 14,
    fontFamily: fonts.medium,
    marginLeft: 2
  } as ViewStyle,

  TicketTopContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    backgroundColor: colors.palette.black00,
    borderWidth: 1,
    borderColor: colors.palette.yellow40,
    marginTop: -Device.screenWidth * 0.10,
    paddingHorizontal: 16,
    paddingVertical: 16
  } as ViewStyle,

  UserScoreContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  UserScoreImage: {
    width: 32,
    height: 32
  } as ImageStyle,

  UserScoreInnerContainer: {
    marginLeft: 8
  } as ViewStyle,

  ScoreValue: {
    fontSize: 16,
    fontFamily: fonts.bold,
    color: colors.palette.white
  } as TextStyle,

  ScoreHeader: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.greyBDB
  } as TextStyle,

  UserMoneyContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  UserMoneyImage: {
    width: 32,
    height: 32
  } as ImageStyle,

  UserMoneyInnerContainer: {
    marginLeft: 8
  } as ViewStyle,

  TicketBGContainer: {
    width: Device.screenWidth - 32,
    marginTop: 24,
    paddingTop: 16,
    paddingBottom: 8,
    paddingHorizontal: 16,
    alignSelf: 'center',
    alignItems: 'center',
    overflow: 'hidden'
  } as ImageStyle,

  ThreeMedalImage: {
    marginTop: -130,
    marginBottom: -140,
    width: 394,
    height: 394
  } as ImageStyle,

  CongoText: {
    fontSize: 24,
    fontFamily: fonts.semibold,
    color: colors.palette.white
  } as TextStyle,

  CongoSubText: {
    fontSize: 14,
    color: colors.palette.greyD3D,
    marginTop: 4,
    marginBottom: 8
  } as TextStyle,

  TicketButtonBg: {
    backgroundColor: colors.palette.grey08,
    marginVertical: 8,
    borderRadius: 8,
    paddingHorizontal: 35,
    paddingVertical: 8,
    width: '100%',
    alignItems: 'center'
  } as ViewStyle,

  ViewDetailText: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.greyF2,
    fontFamily: fonts.medium
  } as TextStyle,

  WinnerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 4
  } as ViewStyle,

  WinnerText: {
    fontSize: 18,
    lineHeight: 27,
    color: colors.palette.white,
    fontFamily: fonts.semibold,
    marginTop: 4,
    marginBottom: 8
  } as TextStyle,

  WinAmountText: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.palette.yellowF7,
    fontFamily: fonts.medium,
    marginRight: 16
  } as TextStyle,

  StartInText: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.palette.white,
    fontFamily: fonts.medium
  } as TextStyle,

  PrizeImage: {
    width: 16,
    height: 16,
    marginRight: 4
  } as ImageStyle
})
