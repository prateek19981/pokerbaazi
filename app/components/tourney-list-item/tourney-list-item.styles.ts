import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    marginHorizontal: 16,
    marginVertical: 8,
    height: 86.7,
    backgroundColor: colors.cardViewBackgroundColor,
  } as ViewStyle,

  SubContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    overflow: 'visible',
    paddingRight: 15,
    borderRadius: 8,
  } as ViewStyle,

  MainContent: {
    width: '60%'
  } as ViewStyle,

  TourneyName: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.greyF2 : colors.palette.black27,
    width: '130%'
  } as ViewStyle,

  ContentContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,

  NPSIcon: {
    width: 12,
    height: 12,
    marginRight: 3,
    alignSelf: 'center'
  } as ImageStyle,

  TournamentName: {
    flexDirection: 'row',
  } as ViewStyle,

  BuyInContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'flex-start'
  } as ViewStyle,

  BuyInLabel: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.greyA2 : colors.palette.grey50,
    lineHeight: 16,
    marginRight: 8
  } as ViewStyle,
  BuyInIcon: {
    width: 16,
    height: 16,
  } as ViewStyle,

  BuyInValue: {
    fontSize: 13,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.greyF2 : colors.palette.black24,
    lineHeight: 16,
    marginLeft: 5
  } as TextStyle,

  BuyInTicketValue: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.greyF2 : colors.palette.black24,
    lineHeight: 16,
    marginLeft: 5
  } as TextStyle,

  DetailsContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  PlayersContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  PlayersIcon: {
    width: 16,
    height: 16,
  } as ViewStyle,

  PlayersCount: {
    fontSize: 14,
    lineHeight: 32,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.greyF2 : colors.palette.grey50,
  } as ViewStyle,

  DateTimeContainer: {
    justifyContent: 'space-between',
    paddingBottom: 22,
  },

  DateText: {
    fontFamily: fonts.regular,
    color: colors.palette.grey70,
    fontSize: 10,
    paddingLeft: 30,
  } as TextStyle,

  TimeGradient: {
    marginLeft: 25,
  } as ViewStyle,

  TimeText: {
    color: isDark ? colors.palette.greyF2 : colors.palette.black24,
    fontSize: 16,
    fontFamily: fonts.regular,
    lineHeight: 20,
    textAlign: 'center',
  } as TextStyle,

  PrizeContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  PrizeCupIcon: {
    width: 16,
    height: 16,
  } as ViewStyle,

  PrizeText: {
    marginLeft: 4,
    fontSize: 14,
    lineHeight: 32,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.greyF2 : colors.palette.grey50,
  } as ViewStyle,

  PrizeTicketIcon: {
    marginLeft: 5,
    width: 16,
    height: 16,
  } as ViewStyle,

  RegistrationTextContainer: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    borderTopLeftRadius: 8,
    borderBottomRightRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    width: 111,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center'
  } as ViewStyle,

  RegistrationText: {
    fontSize: 14,
    color: colors.palette.white,
    fontFamily: fonts.regular,
  } as TextStyle,

  Arrow: {
    borderColor: colors.palette.white,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderTopWidth: 0,
    borderLeftWidth: 0,
    transform: [{ rotate: '-45deg' }],
    height: 8,
    width: 8,
    fontFamily: fonts.regular,
  } as TextStyle,

  FeaturedContainer: {
    position: 'absolute',
    top: 0,
    left: -15,
    zIndex: 2,
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  RibbonLower: {
    height: 5,
    width: 6,
    backgroundColor: colors.palette.black20,
    position: 'absolute',
    bottom: 11,
    left: 9,
    transform: [{ rotate: '13deg' }],
  } as ViewStyle,

  RibbonUpper: {
    height: 34,
    width: 84
  } as ViewStyle,

  RibbonIconContainer: {
    marginHorizontal: 16,
  } as ViewStyle,

  RibbonIcon: {
    width: 34,
    height: 34,
  } as ImageStyle,

  FeaturedText: {
    position: 'absolute',
    top: 11,
    left: 18,
    lineHeight: 8,
    fontFamily: fonts.medium,
    fontSize: 8,
    color: colors.palette.greyF2,
  } as TextStyle,

})
