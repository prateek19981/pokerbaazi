import { ImageStyle, StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { colors, fonts, palette } from '@theme'
import { Device } from '@utils'

export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  FeaturedContainer: {
    overflow: 'hidden',
    backgroundColor: colors.palette.shadowColor,
    marginBottom: 24,
  } as ViewStyle,
  FeaturedCard: {
    backgroundColor: colors.palette.whiteT08,
    width: Device.windowWidth - 32,
    borderRadius: 16,
    paddingTop: 20,
    overflow: 'hidden',
  } as ViewStyle,
  FeaturedContainerList: {
    marginLeft: 16,
    paddingRight: 16,
  } as ViewStyle,
  CarouselContainer: {
    alignItems: 'center',
    marginBottom: 24
  } as ViewStyle,

  PaginationActiveDot: {
    backgroundColor: colors.palette.white,
    height: 6,
    width: 6,
    borderRadius: 6,
    marginHorizontal: 2
  } as ViewStyle,

  PaginationInActiveDot: {
    backgroundColor: colors.palette.grey16,
    height: 6,
    width: 6,
    borderRadius: 6,
    marginHorizontal: 2
  } as ViewStyle,

  PaginationContainer: {
    position: 'absolute',
    flexDirection: 'row',
    justifyContent: 'center',
    bottom: 60,
    left: 0,
    right: 0
  } as ViewStyle,
  FeaturedCardLeftContainer: {
    flexDirection: 'row',
    marginLeft: 8,
  },
  FeaturedMedal: {
    width: 54,
    aspectRatio: 1,
    marginRight: 6
  } as ImageStyle,
  CardTopRightContainer: {
    flex: 1,
    paddingLeft: 10,
    justifyContent: 'space-between',
  } as ViewStyle,
  TournamentNameContainer: {
    justifyContent: 'center'
  } as ViewStyle,

  TournamentNameText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.greyD3D,
    fontWeight: '400',
    marginRight: 16
  } as TextStyle,

  TournamentInfoContainer: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    width: '100%'
  } as ViewStyle,

  TournamentPrizeContainer: {
    flexDirection: 'row',
    width: '35%',
    justifyContent: 'flex-start',
    alignItems: 'center'
  } as ViewStyle,

  TournamentInfoText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.inverseBlackWhiteColor,
    marginLeft: 4
  } as TextStyle,

  TournamentPrizeText: {
    color: colors.palette.greyE3B
  } as TextStyle,

  TournamentPrizeIcon: {
    width: 16,
    height: 16,
  } as ImageStyle,

  PrizeTicketIcon: {
    width: 16,
    height: 16,
    marginLeft: 4,
    marginBottom: 1
  } as ImageStyle,

  TournamentPlayersContainer: {
    flexDirection: 'row',
    width: '30%',
    justifyContent: 'flex-start',
    alignItems: 'center'
  } as ViewStyle,

  TournamentPlayersIcon: {
    width: 16,
    height: 16,
  } as ImageStyle,

  TournamentPlayersText: {
    color: colors.palette.white,
    marginLeft: 4,
  } as TextStyle,

  TournamentEntryContainer: {
    flexDirection: 'row',
    width: '35%',
    paddingRight: 16,
    justifyContent: 'flex-end',
    alignItems: 'center',
  } as ViewStyle,

  TournamentEntryIcon: {
    width: 16,
    height: 16,
  } as ImageStyle,

  TournamentEntryText: {
    color: colors.palette.white,
    lineHeight: 24,
    marginLeft: 4,
  } as TextStyle,

  TournamentEntryTicketText: {
    fontSize: 14
  } as TextStyle,

  TournamentTimeStatusView: {
    height: 32,
    borderRadius: 4,
    borderWidth: 1,
    flexDirection: 'row',
    marginRight: 12,
    borderColor: colors.palette.grey373,
    marginTop: 8,
  } as ViewStyle,

  TournamentTimeView: {
    flex: 1,
    justifyContent: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 8
  } as ViewStyle,

  TournamentDateText: {
    fontFamily: fonts.regular,
    color: colors.palette.greyA6A,
    fontSize: 12,
    flex: 1,
    alignSelf: 'center',
    paddingLeft: 8,
  } as TextStyle,

  TournamentTimeText: {
    fontFamily: fonts.medium,
    color: colors.palette.white,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '600',
  } as TextStyle,

  TournamentStatusView: {
    paddingHorizontal: 12,
    backgroundColor: colors.palette.blue04,
    borderTopRightRadius: 2.5,
    borderBottomRightRadius: 2.5,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  } as ViewStyle,

  TournamentStatusText: {
    fontSize: 12,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    marginRight: 4
  } as TextStyle,

  TournamentStatusArrow: {
    borderColor: colors.palette.white,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    borderTopWidth: 0,
    borderLeftWidth: 0,
    transform: [{ rotate: '-45deg' }],
    height: 8,
    width: 8,
    fontFamily: fonts.regular
  } as TextStyle,

  CardBottomContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 4
  } as ViewStyle,

  CardBottomRightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: '100%'
  } as ViewStyle,

  CardBottomFirstPrize: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center'
  } as ViewStyle,

  FirstPrizeIcon: {
    width: 16,
    height: 16,
    marginRight: 4
  } as ImageStyle,

  FirstPrizeTicketIcon: {
    width: 16,
    height: 16,
  } as ImageStyle,

  FirstPrizeText: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: colors.palette.greyE9E,
    fontWeight: '400',
    lineHeight: 16,
  } as TextStyle,
  FirstPrizeContainer: {
    flexDirection: 'row',
    backgroundColor: colors.palette.white02,
    paddingVertical: 4,
    marginTop: 16,
    paddingHorizontal: 16,
  } as ViewStyle,
  FirstPrizeContainerWithZeroValue: {
    flexDirection: 'row',
    paddingVertical: 4,
    marginTop: 16,
    paddingHorizontal: 16,
  } as ViewStyle,
  MoreContainer: {
    borderWidth: 1,
    borderColor: colors.palette.white,
    height: 40,
    marginHorizontal: 16,
    borderRadius: 8,
    justifyContent: 'center'
  } as ViewStyle,
  MoreText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.greyE9E,
    fontWeight: '400',
    lineHeight: 20,
    textAlign: 'center',
  } as TextStyle,
  Header: {
    marginHorizontal: 16,
    marginBottom: 16,
  } as ViewStyle,

  Title: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fonts.semibold,
    color: colors.palette.greyF2
  } as TextStyle,

  SubTitle: {
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '500',
    fontFamily: fonts.regular,
    color: colors.palette.grey909
  } as TextStyle,

  ShimmerWrapper: {
    backgroundColor: palette.black00,
    paddingHorizontal: 16
  } as ViewStyle,

  Shimmer: {
    height: 290,
    width: '100%'
  } as ViewStyle,

  ShimmerHeader: {
    height: 20,
    width: '60%',
    borderRadius: 4
  } as ViewStyle,

  ShimmerSubHeader: {
    marginTop: 4,
    height: 16,
    width: '40%',
    borderRadius: 4
  } as ViewStyle,

  ShimmerContent: {
    marginTop: 16,
    height: 144,
    width: '100%',
    borderRadius: 16
  } as ViewStyle,

  ShimmerButton: {
    marginTop: 22,
    height: 40,
    width: '100%',
    borderRadius: 8,
    marginBottom: 24
  } as ViewStyle
})
