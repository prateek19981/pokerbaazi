import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const ROW_1_HEIGHT = 30
export const ROW_2_HEIGHT = 24
export const ROW_3_HEIGHT = 42
export const TOURNEY_CARD_TOP_HEIGHT = ROW_1_HEIGHT + ROW_2_HEIGHT + ROW_3_HEIGHT + 2
export const AIC_STRIKE_THROUGH_HEIGHT = 15
export const AIC_STRIP_HEIGHT = 32
export const TOURNEY_CARD_BOTTOM_HEIGHT = 28
export const TOURNEY_CARD_HEIGHT = TOURNEY_CARD_TOP_HEIGHT + TOURNEY_CARD_BOTTOM_HEIGHT

export const makeStyles = createStyleSheet((colors, isDark) => ({
  CardContainer: {
    marginHorizontal: 16,
    marginVertical: 8,
    height: TOURNEY_CARD_HEIGHT,
    backgroundColor: isDark ? colors.palette.black2EE6 : colors.palette.greyEDF,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E,
    borderRadius: 16,
    borderCurve: 'continuous'
  } as ViewStyle,

  CardTopContainer: {
    height: TOURNEY_CARD_TOP_HEIGHT,
    backgroundColor: colors.cardViewBackgroundColor,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    flexDirection: 'row',
    flex: 1
  } as ViewStyle,

  CardTopContainerNoBottom: {
    borderRadius: 16,
    borderCurve: 'continuous'
  } as ViewStyle,

  CardTopContainerNoBottomBg: {
    borderRadius: 16,
    borderCurve: 'continuous'
  } as ImageStyle,

  TournamentImage: {
    marginHorizontal: 6,
    width: 54,
    height: 54,
    alignSelf: 'center'
  } as ImageStyle,

  CardTopRightContainer: {
    flex: 1,
    paddingLeft: 4
  } as ViewStyle,

  TournamentNameContainer: {
    justifyContent: 'center'
  } as ViewStyle,

  Row1: {
    paddingTop: 8,
    paddingBottom: 4,
    height: ROW_1_HEIGHT,
    justifyContent: 'center'
  } as ViewStyle,

  Row2: {
    height: ROW_2_HEIGHT,
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  Row3: {
    height: ROW_3_HEIGHT,
    alignItems: 'center',
    paddingVertical: 8
  } as ViewStyle,

  TournamentNameText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
    paddingRight: 8
  } as ViewStyle,

  Flex0: {
    flex: 0
  } as ViewStyle,

  TournamentPrizeContainer: {
    flexDirection: 'row',
    flex: 1.5,
    justifyContent: 'flex-start',
    alignItems: 'center'
  } as ViewStyle,

  TournamentInfoText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  TournamentPrizeText: {
    color: colors.palette.greyE3B
  } as TextStyle,

  TournamentPrizePoints: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.greyE3B
  } as TextStyle,

  TournamentPrizeIcon: {
    width: 16,
    height: 16,
    marginRight: 4
  } as ImageStyle,

  PrizeTicketIcon: {
    width: 16,
    height: 16,
    marginLeft: 4,
    marginBottom: 1
  } as ImageStyle,

  TournamentPlayersContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center'
  } as ViewStyle,

  TournamentPlayersIcon: {
    width: 16,
    height: 16,
    marginRight: 4
  } as ImageStyle,

  TournamentEntryContainer: {
    flex: 1,
    paddingRight: 16,
    justifyContent: 'flex-end'
  } as ViewStyle,

  TournamentEntrySubContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end'
  } as ViewStyle,

  TournamentEntryIcon: {
    width: 16,
    height: 16,
    marginRight: 4
  } as ImageStyle,

  CashDimmed: {
    width: 18,
    height: 18,
    marginRight: 4
  } as ImageStyle,

  TournamentEntryTicketText: {
    fontSize: 14
  } as TextStyle,

  TournamentTimeStatusContainer: {
    height: 30,
    justifyContent: 'center',
    paddingRight: 12
  } as ViewStyle,

  TournamentTimeStatusView: {
    flex: 1,
    borderRadius: 6,
    borderCurve: 'continuous',
    borderWidth: 1,
    justifyContent: 'center',
    alignContent: 'space-between',
    flexDirection: 'row',
    marginRight: 12,
    alignItems: 'center'
  } as ViewStyle,

  TournamentTimeView: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4
  } as ViewStyle,

  TournamentDateText: {
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
    fontSize: 10
    // lineHeight: 15
  } as TextStyle,

  TournamentTimeText: {
    flex: 1,
    fontFamily: fonts.medium,
    fontSize: 13
  } as TextStyle,

  TournamentStatusView: {
    width: 96,
    height: '100%',
    borderTopRightRadius: 5,
    borderBottomRightRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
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
    height: TOURNEY_CARD_BOTTOM_HEIGHT,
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

  MarginLeft: {
    marginLeft: 10
  } as TextStyle,

  FirstPrizeTicketIcon: {
    width: 20,
    height: 20,
    transform: [{ rotate: '45deg' }],
    marginLeft: 3,
    marginBottom: 1
  } as ImageStyle,

  FirstPrizeText: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: isDark ? colors.inverseBlackWhiteColor : colors.palette.grey384
  } as TextStyle,

  MultipleTicketsContainer: {
    flexDirection: 'row',
    marginRight: 3
  } as ViewStyle,

  FirstPrizeTicketText: {
    fontSize: 12,
    // lineHeight: 12,
    fontFamily: fonts.semibold,
    color: isDark ? colors.inverseBlackWhiteColor : colors.palette.grey384
  } as TextStyle,

  FirstPrizeTicketSuperScriptText: {
    fontSize: 8,
    // lineHeight: 8,
    fontFamily: fonts.semibold,
    color: isDark ? colors.inverseBlackWhiteColor : colors.palette.grey384
  } as TextStyle,

  TimeHelperTextContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  TimeHelperText: {
    fontSize: 11,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.greyA2 : colors.palette.grey34
  } as TextStyle,

  SeparatorView: {
    marginHorizontal: 6,
    width: 1,
    borderRadius: 100,
    height: '80%',
    backgroundColor: isDark ? colors.palette.greyA2 : colors.palette.greyA2
  } as ViewStyle,

  SatelliteTextContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  Arrow: {
    marginLeft: -2,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '180deg' }]
  } as ViewStyle,

  ToolTipText: {
    fontSize: 11,
    fontFamily: fonts.regular,
    color: colors.palette.whiteEA
  } as TextStyle,

  FeaturedContainer: {
    position: 'absolute',
    top: 0,
    left: -15,
    zIndex: 2,
    backgroundColor: colors.palette.transparent
  } as ViewStyle,

  RibbonLower: {
    height: 5,
    width: 6,
    backgroundColor: colors.palette.black20,
    position: 'absolute',
    bottom: 11,
    left: 9,
    transform: [{ rotate: '13deg' }]
  } as ViewStyle,

  RibbonUpper: {
    height: 34,
    width: 84
  } as ImageStyle,

  RibbonIconContainer: {
    marginHorizontal: 16
  } as ViewStyle,

  RibbonIcon: {
    width: 34,
    height: 34
  } as ImageStyle,

  FeaturedText: {
    position: 'absolute',
    top: 11,
    left: 18,
    // lineHeight: 8,
    fontFamily: fonts.medium,
    fontSize: 8,
    color: colors.palette.greyF2
  } as TextStyle,

  NGETagContainer: {
    position: 'absolute',
    top: 75,
    left: 17,
    backgroundColor: colors.palette.red2424,
    width: 40,
    height: 20,
    borderWidth: 1,
    borderColor: colors.palette.red2424,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  NGETag: {
    textAlign: 'center',
    fontFamily: fonts.bold,
    color: colors.palette.red891C,
    fontSize: 12
  } as TextStyle,

  BetaTagOuterContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 80,
    height: 80,
    overflow: 'hidden',
    backgroundColor: colors.palette.transparent
  } as ViewStyle,

  BetaTagContainer: {
    position: 'absolute',
    top: 6,
    left: -20,
    transform: [{ rotate: '-45deg' }],
    backgroundColor: colors.palette.blue04,
    width: 80,
    height: 22,
    borderWidth: 1,
    borderColor: colors.palette.blue3F,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  BetaTag: {
    textAlign: 'center',
    fontFamily: fonts.bold,
    color: colors.palette.white,
    fontSize: 11
  } as TextStyle,

  NGEBetaInfoContainer: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    zIndex: 2,
    width: '100%',
    backgroundColor: colors.palette.greyEDF,
    borderBottomRightRadius: 8,
    borderBottomLeftRadius: 8,
    height: TOURNEY_CARD_BOTTOM_HEIGHT,
    paddingHorizontal: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  NGEBetaInfoText: {
    color: colors.palette.black00,
    fontSize: 10,
    fontFamily: fonts.medium
  } as TextStyle,

  MemberCardContainer: {
    height: TOURNEY_CARD_HEIGHT,
    backgroundColor: colors.palette.yellow6F1,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E,
    borderRadius: 16,
    borderCurve: 'continuous'
  } as ViewStyle,

  AicBg: {
    backgroundColor: colors.palette.yellow6F1
  } as ViewStyle,

  GradientContainer: {
    marginHorizontal: 16,
    marginBottom: -20,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E,
    borderTopRightRadius: 16,
    borderTopLeftRadius: 16,
    borderCurve: 'continuous',
    height: 40,
    justifyContent: 'flex-start',
    alignItems: 'center'
  } as ViewStyle,

  MemberIconContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },

  MemberIcon: {
    width: 24,
    height: 24,
    alignSelf: 'center'
  } as ImageStyle,

  MemberShipInfoText: {
    fontSize: 10,
    fontFamily: fonts.semibold,
    color: colors.palette.brown1d
  } as TextStyle,

  MembershipPattern: {
    position: 'absolute',
    top: 0,
    height: 87,
    width: 111,
    bottom: 0,
    right: 0
  } as ImageStyle,

  StrikeThroughContainer: {
    height: AIC_STRIKE_THROUGH_HEIGHT,
    justifyContent: 'center',
    paddingRight: 16
  } as ViewStyle,

  StrikeThrough: {
    textDecorationLine: 'line-through',
    color: colors.palette.grey909,
    fontSize: 12,
    fontFamily: fonts.semibold,
    textAlign: 'right'
  } as TextStyle,

  DiscountChipWrapperAIC: {
    height: AIC_STRIP_HEIGHT,
    marginRight: 12
  } as ViewStyle,

  DiscountChipWrapperNonAIC: {
    marginVertical: 10,
    marginRight: 12
  } as ViewStyle,

  infoIcon: {
    color: colors.palette.black,
    fontWeight: 'bold'
  } as TextStyle,

  GrayText: {
    color: colors.palette.black00
  } as TextStyle

}))
