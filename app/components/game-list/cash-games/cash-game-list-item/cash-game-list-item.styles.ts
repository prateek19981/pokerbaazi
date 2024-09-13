import { ImageStyle, Insets, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts, getShadowStyle } from '@theme'

export const CARD_HEIGHT = 84
export const CARD_HEIGHT_WITH_FOOTER = 116
export const CARD_HEIGHT_CUSTOM_PRACTICE = 116
export const CARD_MARGIN_HORIZONTAL = 16
export const CARD_BORDER_RADIUS = 16

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  ShadowContainer: {
    ...getShadowStyle(4)
  } as ViewStyle,

  Container: {
    borderRadius: CARD_BORDER_RADIUS,
    borderCurve: 'continuous',
    height: CARD_HEIGHT,
    marginHorizontal: CARD_MARGIN_HORIZONTAL,
    marginVertical: 12,
    backgroundColor: colors.cardViewBackgroundColor,
    flexDirection: 'column',
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E
  } as ViewStyle,

  CardViewCustomPractice: {
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.blue2SK,
    height: CARD_HEIGHT_CUSTOM_PRACTICE
  } as ViewStyle,

  CardViewZoom: {
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.blue2SK,
    borderWidth: isDark ? 0.5 : 0,
    borderColor: colors.palette.green0F
  } as ViewStyle,

  CardViewWithFooter: {
    height: CARD_HEIGHT_WITH_FOOTER,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.blue1CF2 : colors.palette.greyEC
  } as ViewStyle,

  CardViewFooter: {
    height: CARD_HEIGHT_WITH_FOOTER - CARD_HEIGHT - 2,
    marginHorizontal: 1.5,
    bottom: 1,
    backgroundColor: isDark ? colors.palette.black2EE6 : colors.palette.greyEDF,
    borderBottomLeftRadius: CARD_BORDER_RADIUS,
    borderBottomRightRadius: CARD_BORDER_RADIUS,
    alignItems: 'center',
    paddingLeft: 8,
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  FeatureContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  LeaderboardInfoContainer: {
    width: 130,
    backgroundColor: colors.palette.orangeFB30,
    height: CARD_HEIGHT_WITH_FOOTER - CARD_HEIGHT - 2,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomRightRadius: CARD_BORDER_RADIUS,
    justifyContent: 'center',
    paddingRight: 8
  } as ViewStyle,

  LeaderboardEdge: {
    width: 0,
    height: 0,
    backgroundColor: colors.palette.transparent,
    borderStyle: 'solid',
    borderRightWidth: CARD_HEIGHT_WITH_FOOTER - CARD_HEIGHT - 2,
    borderTopWidth: CARD_HEIGHT_WITH_FOOTER - CARD_HEIGHT - 2,
    borderRightColor: colors.palette.transparent,
    borderTopColor: colors.palette.orangeFB30,
    transform: [{ rotate: '180deg' }],
    left: -30,
    position: 'absolute'
  } as ViewStyle,

  LeaderboardPrizeIcon: {
    width: 14,
    height: 14,
    marginHorizontal: 4
  } as ImageStyle,

  LeaderboardPrizeText: {
    fontSize: 12,
    color: colors.palette.orange43,
    fontFamily: fonts.medium
  } as TextStyle,

  FeatureIconContainer: {

  } as ViewStyle,

  FeatureIconContainerHitSlop: {
    top: 10,
    bottom: 10
  } as Insets,

  FeatureIcon: {
    marginHorizontal: 8
  },

  PlaceholderGameTypeBadge: {
    width: 75,
    height: 20,
    minWidth: 64,
    position: 'absolute',
    top: -9,
    left: 16,
    borderRadius: 2,
    borderCurve: 'continuous'
  } as ViewStyle,

  GameTypeBadgeBack: {
    position: 'absolute',
    width: 'auto',
    height: 'auto',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0
  } as ViewStyle,

  GameTypeBadge: {
    minWidth: 64,
    height: 20,
    position: 'absolute',
    top: -10,
    left: 14,
    borderRadius: 2,
    borderCurve: 'continuous',
    overflow: 'hidden',
    elevation: 1000,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  BombPotBadge: {
    right: 14,
    position: 'absolute',
    top: -10,
    borderRadius: 2,
    borderCurve: 'continuous',
    overflow: 'hidden',
    elevation: 1000,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.brown2C1,
    paddingHorizontal: 4,
    paddingVertical: 2
  } as ViewStyle,

  BombPotBadgeText: {
    fontSize: 10,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  GameTypeBadgeSuperHoldem: {
    minWidth: 90
  } as ViewStyle,

  ActiveBadge: {
    minWidth: 120,
    minHeight: 20,
    position: 'absolute',
    top: -10,
    left: 80,
    borderRadius: 4,
    borderCurve: 'continuous',
    overflow: 'hidden',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center'
  } as ViewStyle,

  DetailsContainer: {
    flexDirection: 'row',
    height: CARD_HEIGHT
  } as ViewStyle,

  ContentContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    width: '100%',
    height: CARD_HEIGHT,
    overflow: 'visible'
  } as ViewStyle,

  TopContent: {
    width: 100
  } as ViewStyle,

  MiddleContent: {
    width: 60
  } as ViewStyle,

  BottomContent: {
    width: 80
  } as ViewStyle,

  GameTypeBadgeText: {
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.medium,
    textTransform: 'uppercase'
  } as TextStyle,

  ActiveBadgeText: {
    lineHeight: 12,
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.medium
  } as TextStyle,

  PlaceholderContent: {
    width: 50,
    height: 20
  } as ViewStyle,

  ContentIconContainer: {
    position: 'absolute',
    opacity: 0.9,
    top: 9,
    left: 0
  } as ViewStyle,

  ContentIcon: {
    width: 14,
    height: 14
  } as ImageStyle,

  ContentIconSvg: {
    width: 14,
    height: 14
  } as ImageStyle,

  ContentValue: {
    paddingLeft: 20,
    fontSize: 16,
    lineHeight: 32,
    fontFamily: fonts.medium,
    opacity: 0.9,
    color: isDark ? colors.palette.white : colors.palette.black27
  } as TextStyle,

  ShimmerValuePlaceholder: {
    marginLeft: 20,
    height: 16,
    width: 30,
    marginVertical: 8,
    borderRadius: 100,
    borderCurve: 'continuous'
  } as ViewStyle,

  ContentValueTag: {
    paddingLeft: 20,
    fontSize: 16,
    lineHeight: 32,
    fontFamily: fonts.medium,
    opacity: 0.9,
    color: colors.palette.yellow68
  } as TextStyle,

  ContentText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.greyC1 : colors.palette.grey9E
  } as TextStyle,

  ZoomListBackgroundImg: {
    position: 'absolute',
    top: 17,
    right: -3,
    width: 34,
    height: 50
  } as ImageStyle,

  ZoomBadge: {
    position: 'absolute',
    top: -10,
    right: 8,
    height: 20,
    flexDirection: 'row',
    elevation: 1000,
    paddingHorizontal: 10,
    paddingVertical: 1,
    borderRadius: 3,
    borderCurve: 'continuous',
    backgroundColor: colors.palette.green2D,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  FlashLogo: {
    width: 30,
    height: 57
  } as ImageStyle,

  RITBadge: {
    position: 'absolute',
    width: 46,
    height: 20,
    top: -10,
    elevation: 1000,
    paddingHorizontal: 10,
    paddingVertical: 1,
    borderRadius: 4,
    borderCurve: 'continuous',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black46 : colors.palette.greyCC,
    backgroundColor: isDark ? colors.palette.black27 : colors.palette.whiteEA,
    flexDirection: 'row',
    marginRight: 6
  } as ViewStyle,

  RitIcon: {
    height: 10,
    width: 27
  } as ImageStyle,

  TestLabel: {
    fontSize: 8,
    position: 'absolute',
    top: 12,
    left: 8,
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.regular
  } as TextStyle,

  PracticeIndicator: {
    backgroundColor: colors.palette.red4E,
    width: 8,
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12
  } as ViewStyle,

  BottomContentFree: {
    // width: 80,
    flexDirection: 'column',
    marginRight: 30
  } as ViewStyle,

  BigLabelContentValue: {
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 24,
    fontFamily: fonts.medium,
    opacity: 0.9,
    color: colors.palette.white
  } as TextStyle,

  BigLabelContentText: {
    textAlign: 'center',
    fontSize: 10,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.greyC1 : colors.palette.grey9E
  } as TextStyle,

  BigLabelContainer: {
    backgroundColor: colors.palette.green04,
    borderRadius: 4,
    borderCurve: 'continuous',
    marginVertical: 6,
    paddingHorizontal: 16
  } as ViewStyle,

  PracticeGameContainer: {
    backgroundColor: isDark ? colors.palette.blue1CF2 : colors.palette.white,
    flexDirection: 'row',
    paddingVertical: 6,
    justifyContent: 'space-around',
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12
  } as ViewStyle,

  PracticeGameBadge: {
    backgroundColor: colors.palette.red4E,
    borderRadius: 4,
    borderCurve: 'continuous'
  } as ViewStyle,

  PracticeGameBadgeText: {
    color: colors.palette.white,
    paddingHorizontal: 10,
    paddingVertical: 4,
    fontSize: 10,
    fontFamily: fonts.medium
  } as TextStyle,

  PracticeGameBadgeHelperText: {
    color: isDark ? colors.palette.white : colors.palette.grey1D,
    paddingHorizontal: 10,
    paddingVertical: 4,
    fontSize: 10,
    fontFamily: fonts.regular
  } as TextStyle,

  CardBackground: {
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    borderRadius: CARD_BORDER_RADIUS,
    borderCurve: 'continuous',
    position: 'absolute',
    height: '100%',
    width: '100%'
  } as ImageStyle,

  CardViewGradient: {
    borderRadius: CARD_BORDER_RADIUS,
    borderCurve: 'continuous',
    resizeMode: 'center',
    position: 'absolute',
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: isDark ? colors.palette.black1C : colors.palette.blueE8
  } as ViewStyle,

  VipTagView: {
    position: 'absolute',
    top: 0,
    right: 0,
    overflow: 'hidden',
    borderTopRightRadius: CARD_BORDER_RADIUS
  } as ImageStyle,

  PlayingCountContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  PlayingIconWrapper: {
    backgroundColor: colors.palette.green35,
    height: 18,
    flexDirection: 'row',
    paddingHorizontal: 4,
    borderRadius: 4,
    borderCurve: 'continuous',
    alignItems: 'center',
    justifyContent: 'center',
    alignContent: 'center',
    top: 6,
    marginLeft: 8
  } as ViewStyle,

  PlayingIcon: {
    height: 8,
    width: 8
  } as ImageStyle,

  PlayingIconValue: {
    color: colors.palette.white,
    marginLeft: 4,
    fontFamily: fonts.medium,
    fontSize: 12
  } as TextStyle,

  SuperVIPCardView: {
    borderWidth: 1,
    borderColor: colors.palette.yellow232,
    backgroundColor: isDark ? colors.palette.black1C : colors.palette.orangeF4
  } as ViewStyle,

  FlashCardView: {
    backgroundColor: isDark ? colors.cardViewBackgroundColor : colors.palette.blue2SK
  } as ViewStyle,

  FlashCardViewWithFooter: {
    height: CARD_HEIGHT_WITH_FOOTER,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.green03 : colors.palette.greenBB
  } as ViewStyle,

  FlashFooter: {
    flex: 1,
    borderBottomRightRadius: CARD_BORDER_RADIUS,
    borderBottomLeftRadius: CARD_BORDER_RADIUS,
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingHorizontal: 12
  } as ViewStyle,

  FlashFooterText: {
    color: isDark ? colors.inverseBlackWhiteColor : colors.palette.black2A3,
    fontSize: 12,
    fontFamily: fonts.regular
  } as TextStyle

})
