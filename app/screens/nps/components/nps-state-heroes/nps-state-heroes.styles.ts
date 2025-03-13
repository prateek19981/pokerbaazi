import { Device } from '@baazi-games/rn-utils-device'
import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    width: Device.screenWidth,
    marginBottom: 24
  } as ViewStyle,

  StateHeroBGContainer: {
    width: '100%'
  } as ImageStyle,

  HeaderContainer: {
    width: Device.screenWidth,
    height: 54
  } as ViewStyle,

  Header: {
    height: '100%',
    width: '100%'
  } as ImageStyle,

  StateHeroShareBGContainer: {
    width: Device.screenWidth - 32,
    alignSelf: 'center',
    borderRadius: 16,
    overflow: 'hidden',
    marginTop: 3
  } as ImageStyle,

  ShareIconContainer: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 1
  } as ViewStyle,

  CrownTopContainer: {
    marginTop: 24,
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
    borderRadius: 16,
    backgroundColor: colors.palette.yellow80,
    borderWidth: 1,
    borderColor: colors.palette.yellow40,
    marginHorizontal: 16,
    marginVertical: 16
  } as ViewStyle,

  TicketTopContainerBottomWidth: {
    borderBottomWidth: 0
  } as ViewStyle,

  TopPlayersBG: {
    width: 253,
    height: 24,
    alignSelf: 'center'
  } as ImageStyle,

  UserDetailsContainer: {
    marginVertical: 16,
    marginHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  UserScoreContainer: {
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
    flexDirection: 'row',
    marginLeft: 50,
    alignItems: 'center'
  } as ViewStyle,

  UserMoneyImage: {
    width: 32,
    height: 32
  } as ImageStyle,

  UserMoneyInnerContainer: {
    marginLeft: 8
  } as ViewStyle,

  TicketImageContainer: {
    height: (Device.screenWidth - 64) * (98 / 296),
    width: Device.screenWidth - 64
  } as ViewStyle,

  TicketImage: {
    width: '100%',
    height: '100%'
  } as ImageStyle,

  AnimationMessageContainer: {
    height: 42,
    marginVertical: 16,
    flexDirection: 'row',
    borderRadius: 8,
    backgroundColor: colors.palette.white008,
    alignItems: 'center',
    width: Device.screenWidth - 32,
    alignSelf: 'center'
  } as ViewStyle,

  AnimationMessage: {
    flex: 1,
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.greyD3D,
    lineHeight: 14,
    paddingLeft: 16,
    paddingRight: 8
  } as TextStyle,

  AnimationImageContainer: {
    borderRadius: 8,
    width: 72,
    height: '100%',
    backgroundColor: colors.palette.white008
  } as ViewStyle,

  FireLottie: {
    position: 'absolute',
    width: '130%',
    left: -60,
    right: -60,
    bottom: 0,
    aspectRatio: 1,
  } as ImageStyle,

  AnimationImage: {
    width: 24,
    height: 24
  } as ImageStyle,

  AnimationCount: {
    marginLeft: 4,
    fontSize: 14,
    lineHeight: 24,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle
})
