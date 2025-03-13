import { Device } from '@baazi-games/rn-utils-device'
import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  CarouselContainer: {
    backgroundColor: colors.palette.white008,
    marginBottom: 24,
    paddingBottom: 24,
    height: 352
  } as ViewStyle,

  HeaderMT: {
    paddingTop: 24
  } as ViewStyle,

  Header: {
    marginVertical: 16
  } as ViewStyle,

  HeaderText: {
    marginLeft: 16,
    fontSize: 16,
    fontWeight: '600',
    fontFamily: fonts.bold,
    color: colors.palette.greyF2,
    lineHeight: 24
  } as TextStyle,

  CarouselCardContainer: {
    alignItems: 'center'
  } as ViewStyle,

  SectionBanner: {
    backgroundColor: colors.palette.white008,
    borderRadius: 16,
    height: 242,
    marginTop: 6
  } as ViewStyle,

  SectionBannerH1: {
    height: 196
  } as ViewStyle,

  SectionBannerH2: {
    height: 242
  } as ViewStyle,

  ScheduleBannerTitle: {
    marginVertical: 16,
    fontSize: 12,
    color: colors.palette.greyA6A,
    fontWeight: '400',
    fontFamily: fonts.regular,
    paddingRight: 35
  } as TextStyle,

  CarouselImage: {
    width: '100%',
    height: '100%',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24
  } as ImageStyle,

  StateHeroShareBGContainer: {
    height: 194,
    borderRadius: 16
  } as ImageStyle,

  ShareFireContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48
  } as ViewStyle,

  ShareTextIconContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ShareText: {
    marginLeft: 4,
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 24,
    color: colors.palette.white
  } as TextStyle,

  ShareIcon: {
    top: 16,
    right: 16
  } as ImageStyle,

  ShareTextFireLikeSeparator: {
    width: 0.5,
    height: 24,
    backgroundColor: colors.palette.grey373
  } as ViewStyle,

  AnimationImageContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  CrownTopContainer: {
    flexDirection: 'row',
    marginTop: 16,
    marginLeft: 16,
    alignItems: 'center',
    overflow: 'hidden'
  } as ViewStyle,

  CrownContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 80,
    height: 80,
    marginRight: 8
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
    width: 52,
    height: 52
  } as ImageStyle,

  UserName: {
    fontSize: 14,
    fontFamily: fonts.bold,
    lineHeight: 20,
    color: colors.palette.white
  } as TextStyle,

  UserLocation: {
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 16,
    color: colors.palette.greyA6A
  } as TextStyle,

  UserMedalsContainer: {
    marginTop: 8
  } as ImageStyle,

  UserMedalsBGContainer: {
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end'
  } as ImageStyle,

  AvatarMedalsInnerContainer: {
    flexDirection: 'row',
    justifyContent: 'center'
  } as ViewStyle,

  AvatarMedal: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  AvatarMiddle: {
    paddingHorizontal: 16
  } as ViewStyle,

  AvatarMedalImage: {
    width: 21,
    height: 24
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

  TopPlayersBG: {
    width: 253,
    height: 24,
    alignSelf: 'center'
  } as ImageStyle,

  UserDetailsContainer: {
    borderRadius: 16,
    backgroundColor: colors.palette.black00,
    borderWidth: 0.5,
    borderColor: colors.palette.yellow40,
    marginHorizontal: 16,
    marginVertical: 16,
    paddingVertical: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    height: 64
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
    color: colors.palette.greyBDB,
  } as TextStyle,

  UserRankBGTopContainer: {
    position: 'absolute',
    right: 15,
    top: -6,
    width: 42,
    height: 28
  } as ViewStyle,

  UserRankBGContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%'
  } as ImageStyle,

  UserRank: {
    fontSize: 16,
    fontFamily: fonts.bold,
    lineHeight: 24,
    color: colors.palette.white,
    marginBottom: 2
  } as TextStyle,

  UserMoneyContainer: {
    flexDirection: 'row',
    marginLeft: 48,
    alignItems: 'center'
  } as ViewStyle,

  UserMoneyImage: {
    width: 32,
    height: 32
  } as ImageStyle,

  UserMoneyInnerContainer: {
    marginLeft: 8
  } as ViewStyle,

  PaginationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: 16,
    alignSelf: 'center'
  } as ViewStyle,

  ActiveText: {
    fontSize: 10,
    fontFamily: fonts.medium,
    color: colors.palette.black212
  } as TextStyle,

  ActiveDot: {
    width: 34,
    height: 20,
    borderRadius: 100,
    backgroundColor: colors.palette.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 5
  } as ViewStyle,

  InactiveDot: {
    width: 34,
    height: 20,
    borderRadius: 100,
    backgroundColor: colors.palette.white12,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 5
  } as ViewStyle,

  NeighbourDot: {
    width: 8,
    height: 8,
    borderRadius: 10,
    backgroundColor: colors.palette.white12,
    marginHorizontal: 5
  } as ViewStyle,

  FarDot: {
    width: 6,
    height: 6,
    borderRadius: 5,
    backgroundColor: colors.palette.white12,
    marginHorizontal: 5
  } as ViewStyle,

  FireLottie: {
    position: 'absolute',
    left: '50%',
    transform: [{ translateX: -(Device.screenWidth * 1.5) / 2 }], // Shift back by half the width
    height: 232,
    width: Device.screenWidth * 1.5,
    bottom: 0
  } as ImageStyle,
})
