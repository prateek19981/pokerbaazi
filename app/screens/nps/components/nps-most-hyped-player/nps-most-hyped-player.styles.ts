import { Device } from '@baazi-games/rn-utils-device'
import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  CarouselContainer: {
    backgroundColor: colors.palette.white008,
    paddingVertical: 16,
    paddingHorizontal: 16,
    marginBottom: 16
  } as ViewStyle,

  HeaderText: {
    marginBottom: 16,
    fontSize: 16,
    fontFamily: fonts.semibold,
    color: colors.palette.greyF2,
    lineHeight: 24
  } as TextStyle,

  CarouselCardContainer: {
    alignItems: 'center'
  } as ViewStyle,

  SectionBannerShadow: {
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4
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
    height: 240,
    width: '100%',
    borderRadius: 16
  } as ImageStyle,

  AnimationImageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4
  } as ViewStyle,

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
  } as TextStyle,

  CrownTopContainer: {
    flexDirection: 'row',
    marginTop: 16,
    marginLeft: 16,
    alignItems: 'center'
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
    width: 56,
    height: 56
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

  CustomRow: {
    paddingTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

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

  CongratulationsText: {
    marginTop: 4,
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fonts.semibold,
    color: colors.palette.yellowF7,
    textTransform: 'uppercase'
  } as TextStyle,

  YouWonText: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.medium,
    color: colors.palette.greyA6A,
    textAlign: 'center'
  } as TextStyle,

  FreeTicketStyle: {
    marginVertical: 8,
    height: (Device.screenWidth - 32) * (84 / 327),
    width: Device.screenWidth - 32
  } as ImageStyle,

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

  WrapContainer: {
    marginHorizontal: 16,
    marginVertical: 16,
    backgroundColor: colors.palette.yellow016,
    borderRadius: 16
  },

  UserDetailsContainer: {
    borderRadius: 16,
    backgroundColor: colors.palette.black00,
    borderWidth: 0.5,
    borderColor: colors.palette.yellow40,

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
    color: colors.palette.greyBDB
  } as TextStyle,

  UserRankBGContainer: {
    position: 'absolute',
    right: 15,
    top: -6,
    width: 42,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center'
  } as ImageStyle,

  UserRank: {
    fontSize: 16,
    fontFamily: fonts.bold,
    lineHeight: 24,
    color: colors.palette.white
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
  } as ViewStyle
})
