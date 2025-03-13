import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  CarouselContainer: {
    marginBottom: 16,
    backgroundColor: colors.palette.white008,
    paddingVertical: 16,
    paddingHorizontal: 16
  } as ViewStyle,

  HeaderText: {
    marginBottom: 16,
    fontSize: 16,
    fontFamily: fonts.semibold,
    color: colors.palette.greyF2,
    lineHeight: 24
  } as TextStyle,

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
    width: '100%',
    borderColor: colors.palette.yellow016,
    borderWidth: 1,
    backgroundColor: colors.palette.greyB60A,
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
    marginVertical: 16,
    marginLeft: 16,
    alignItems: 'center'
  } as ViewStyle,

  CrownContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 56,
    height: 56,
    marginRight: 12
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
    width: 54,
    height: 54
  } as ImageStyle,

  UserName: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    lineHeight: 21,
    textTransform: 'capitalize',
    color: colors.palette.white
  } as TextStyle,

  UserLocation: {
    fontSize: 12,
    fontFamily: fonts.medium,
    lineHeight: 16,
    color: colors.palette.gre7A7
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

  UserDetailsContainer: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  UserScoreContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderWidth: 0.5,
    borderColor: colors.palette.yellow24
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
    right: 0,
    top: 0,
    width: 113,
    height: 96,
    paddingTop: 26,
    paddingLeft: 26,
    justifyContent: 'flex-start',
    alignItems: 'flex-start'
  } as ImageStyle,

  UserRank: {
    fontSize: 16,
    fontFamily: fonts.bold,
    lineHeight: 24,
    color: colors.palette.white
  } as TextStyle,

  UserRankTitle: {
    fontSize: 10,
    fontFamily: fonts.medium,
    lineHeight: 14,
    color: colors.palette.gre7A7
  } as TextStyle,

  UserMoneyContainer: {
    flex: 1,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderWidth: 0.5,
    borderColor: colors.palette.yellow24,
    flexDirection: 'row',
    marginLeft: 8,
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
