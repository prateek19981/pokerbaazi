import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const ITEM_HEIGHT = 62
const BORDER_RADIUS = 12

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  CardContainer: {
    flexDirection: 'row',
    backgroundColor: colors.cardViewBackgroundColor,
    borderRadius: BORDER_RADIUS,
    paddingHorizontal: 8,
    paddingRight: 6,
    justifyContent: 'center',
    marginVertical: 6,
    marginHorizontal: 16,
    height: ITEM_HEIGHT,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E
  } as ViewStyle,

  SatelliteToImage: {
    width: 30,
    height: 30,
    marginRight: 3
  } as ImageStyle,

  CardContainerFadeout: {
    opacity: 0.8
  } as ViewStyle,

  BadgeOuter: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: ITEM_HEIGHT,
    borderRadius: BORDER_RADIUS,
    overflow: 'hidden'
  } as ViewStyle,

  Badge: {
    width: 8,
    height: '100%',
    backgroundColor: colors.palette.green11B
  } as ViewStyle,

  BustedBadge: {
    backgroundColor: colors.palette.redE85
  } as ViewStyle,

  CardContainerBusted: {
    opacity: 0.8
  } as ViewStyle,

  FistItemRowContent: {
    width: 44,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  SecondItemRowContent: {
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'center'
  } as ViewStyle,

  ThirdItemRowContent: {
    width: 54,
    alignSelf: 'center',
    alignItems: 'flex-start',
    justifyContent: 'center'
  } as ViewStyle,

  ThirdItemRowContentHitSlop: {
    top: 14,
    left: 14,
    bottom: 14,
    right: 14
  },

  FourthItemRowContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    width: 100,
    paddingLeft: 6
  } as ViewStyle,

  FourthItemRowContentMoreWidth: {
    width: 100,
    justifyContent: 'flex-start'
  } as ViewStyle,

  TableImageStyle: {
    width: 46,
    height: 46 / (424 / 216),
    alignItems: 'center',
    justifyContent: 'center'
  } as ImageStyle,

  IconBack: {
    height: 20,
    width: 20,
    alignItems: 'center',
    justifyContent: 'center',
    alignContent: 'center',
    transform: [{ rotate: '180deg' }]
  } as ViewStyle,

  ReEntryContainer: {
    marginLeft: 4,
    marginRight: 4,
    height: 16,
    width: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.green4E,
    borderWidth: 1,
    borderColor: colors.palette.green0F
  } as ViewStyle,

  ReEntryText: {
    fontSize: 10,
    fontFamily: fonts.semibold,
    color: colors.palette.white
  } as TextStyle,

  UsernameText: {
    flexShrink: 1
  } as TextStyle,

  LocationText: {
    marginTop: 4,
    flexShrink: 1,
    fontSize: 11,
    color: colors.palette.grey909
  } as TextStyle,

  NameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  TextParagraph: {
    fontSize: 13,
    color: isDark ? colors.palette.whiteEA : colors.palette.black00,
    fontFamily: fonts.medium
  } as TextStyle,

  TextPrimary: {
    fontSize: 13,
    color: isDark ? colors.palette.whiteEA : colors.palette.black00,
    fontFamily: fonts.medium
  } as TextStyle,

  TextPrimaryBlack: {
    fontSize: 12,
    color: isDark ? colors.palette.whiteEA : colors.palette.black27,
    fontFamily: fonts.medium
  } as TextStyle,

  TextPrimaryPercent: {
    marginLeft: 2,
    marginTop: 2,
    fontSize: 11,
    color: isDark ? colors.palette.whiteA0 : colors.palette.grey47,
    fontFamily: fonts.regular
  } as TextStyle,

  GamesChipIconStyle: {
    width: 15,
    height: 15,
    marginRight: 4
  } as ImageStyle,

  MoneyIconStyle: {
    width: 16,
    height: 16,
    marginRight: 6
  } as ImageStyle,

  LinearGradientContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: ITEM_HEIGHT,
    borderRadius: BORDER_RADIUS
  } as ViewStyle,

  LinearGradientText: {
    color: colors.palette.white,
    fontFamily: fonts.medium
  } as TextStyle,

  LinearGradientLocationText: {
    color: colors.palette.white,
    fontFamily: fonts.medium
  } as TextStyle,

  BustedText: {
    fontSize: 13,
    color: colors.palette.redE85,
    fontFamily: fonts.medium
  } as TextStyle,

  ChipStackBBLabel: {
    fontSize: 10
  } as TextStyle,

  PodiumRankImage: {
    width: 26,
    height: 26
  } as ImageStyle,

  DealBadgeContainer: {
    position: 'absolute',
    right: 6,
    top: 0
  } as ViewStyle,

  DealBadgeImage: {
    height: 20,
    width: 30
  } as ImageStyle,

  BubbleImageContainer: {
    alignSelf: 'center',
    alignItems: 'center',
    justifySelf: 'flex-end',
    justifyContent: 'center',
    marginLeft: 10,
    zIndex: 10
  } as ViewStyle,

  BubbleBadge: {
    height: 24,
    width: 24
  } as ImageStyle,

  BubbleProtectionContainer: {
    width: '100%'
  } as ViewStyle,

  BubbleProtectionText: {
    flex: 1,
    color: colors.palette.grey4D5,
    fontSize: 14,
    fontFamily: fonts.medium
  } as TextStyle
})
