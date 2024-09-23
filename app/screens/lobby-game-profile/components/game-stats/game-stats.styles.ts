import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

const CARD_WIDTH = 26
const CARD_HEIGHT = 86 / 58 * CARD_WIDTH
const CARD_BORDER_RADIUS = 5

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  ScrollViewContentContainer: {
    paddingRight: 30
  } as ViewStyle,

  AbsoluteCenter: {
    ...Device.isAndroid && ({ height: Device.screenHeight / 2 }),
    top: Device.isIOS ? Device.screenHeight / 6 : 0
  } as ViewStyle,

  Wrapper: {
    padding: 15,
    paddingBottom: 40,
  } as ViewStyle,

  CircularProgressContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
    width: (Device.screenWidth - 48) / 2,
    borderRadius: 16,
    paddingVertical: 10,
  } as ViewStyle,

  CircleProgressInfoContainer: {
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 10
  } as ViewStyle,

  CircleProgressUpperText: {
    fontSize: 20,
    lineHeight: 20,
    fontFamily: fonts.medium,
    color: colors.palette.blue67
  } as TextStyle,

  CenteredRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginHorizontal: 0
  } as ViewStyle,

  CircleProgressUpperTitle: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey92,
  } as TextStyle,

  CircleProgressLowerText: {
    fontSize: 16,
    lineHeight: 20,
    fontFamily: fonts.medium,
    color: colors.palette.red06
  } as TextStyle,

  CircleProgressLowerTitle: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey92,
    marginRight: 4,
  } as TextStyle,

  StealProgressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  ProgressText: {
    fontSize: 18,
    lineHeight: 36,
    fontFamily: fonts.medium,
    color: colors.inverseBlackWhiteColor
  } as ViewStyle,

  StealText: {
    fontSize: 14,
    lineHeight: 16,
    fontFamily: fonts.regular,
    color: colors.palette.grey92,
    marginRight: 4
  } as ViewStyle,

  SpaceBetweenRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  MultiHorizontalProgressLeftTitle: {
    fontSize: 11,
    lineHeight: 16,
    fontFamily: fonts.regular,
    color: colors.palette.orange1B,
    marginRight: 4
  } as TextStyle,

  MultiHorizontalProgressLeftValueText: {
    fontSize: 16,
    lineHeight: 23,
    fontFamily: fonts.regular,
    color: colors.palette.orange1B,
    marginRight: 6
  } as TextStyle,

  MultiHorizontalProgressRightTitle: {
    fontSize: 11,
    lineHeight: 16,
    fontFamily: fonts.regular,
    color: colors.palette.blue67,
    marginLeft: 4
  } as TextStyle,

  MultiHorizontalProgressRightValueText: {
    fontSize: 16,
    lineHeight: 23,
    fontFamily: fonts.regular,
    color: colors.palette.blue67,
    marginLeft: 6
  } as TextStyle,

  HorizontalProgressContainer: {
    marginTop: 15,
    paddingHorizontal: 8,
    paddingVertical: 12
  } as ViewStyle,

  MultiHorizontalProgressContainer: {
    height: 7,
    borderRadius: 8
  } as ViewStyle,

  RaiseProgressWrapper: {
    flexDirection: 'row',
    marginTop: 15
  } as ViewStyle,

  HorizontalProgress: {
    flex: 1,
    height: 6,
    marginLeft: 6,
    borderRadius: 100,
  } as ViewStyle,

  RowProgressContainer: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderRadius: 16
  } as ViewStyle,

  MarginBetweenRow: {
    width: 4
  } as ViewStyle,

  InfoContainer: {
    paddingVertical: 22,
    paddingHorizontal: 2,
    marginTop: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,

  Center: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: 4
  } as ViewStyle,

  LeftBorder: {
    borderLeftColor: colors.palette.greyEDE,
    borderLeftWidth: 1
  } as ViewStyle,

  InfoPercentageText: {
    fontSize: 18,
    lineHeight: 25,
    fontFamily: fonts.regular,
    color: colors.palette.black00,
  } as TextStyle,

  InfoText: {
    fontSize: 11,
    lineHeight: 17,
    fontFamily: fonts.regular,
    color: colors.palette.blue67,
    marginRight: 4
  } as TextStyle,

  FilterButton: {
    borderRadius: 4
  } as ViewStyle,
  MeterContainer: { flexDirection: 'row', justifyContent: 'space-between' } as ViewStyle,
  HorizontalProgressContentContainer: { width: 130 },
  ProgressContainer: { marginLeft: 6 },

  CircleProgressLabelContainer: {
    flex: 1,
    flexDirection: 'row',
    marginTop: -40,
    justifyContent: 'space-between',
    alignItems: 'center',
    alignContent: 'center',
    width: 140,
  } as ViewStyle,

  ScoreContainer: {
    flex: 1,
    marginTop: 18,
  } as ViewStyle,

  ScoreTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  } as ViewStyle,

  ImageIcon: {
    width: 32,
    height: 40
  } as ImageStyle,

  ScoreTitle: {
    fontSize: 16,
    lineHeight: 19.2,
    fontFamily: fonts.medium,
    marginLeft: 7,
    color: colors.inverseBlackWhiteColor
  },
  ScoreSubText: { fontSize: 16, lineHeight: 19.2, fontFamily: fonts.regular, color: colors.inverseBlackWhiteColor },

  ListItemContainer: {
    marginVertical: 10,
    borderRadius: 10,
    paddingBottom: 10,
  } as ViewStyle,

  AmountBlindContainer: {
    flexDirection: 'row',
    alignContent: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 20,
  } as ViewStyle,

  CardsContainer: {
    flexDirection: 'row',
    alignContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 10,
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginBottom: 6,
  } as ViewStyle,

  WinAmountContainer: {
    flex: 1,
    flexDirection: 'column',
    alignContent: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    height: 40,
    width: 64
  } as ViewStyle,

  BlindsContainer: {
    flex: 1,
    flexDirection: 'column',
    alignContent: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    height: 40,
    width: 64
  } as ViewStyle,

  WinAmountText: {
    fontSize: 20,
    fontFamily: fonts.medium,
    color: colors.palette.green04,
    lineHeight: 22
  } as TextStyle,

  LossAmountText: {
    color: colors.palette.redAE,
  } as TextStyle,

  LabelText: {
    fontSize: 11,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.greyCC : colors.palette.grey92,
    lineHeight: 12,
    marginTop: 3,
  } as TextStyle,

  LabelTextCards: {
    marginBottom: 6,
  } as TextStyle,

  BlindIconValueContainer: {
    flex: 1,
    flexDirection: 'row',
    alignContent: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  BlindAmountText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
    lineHeight: 18,
    marginLeft: 4
  } as TextStyle,

  BlindIcon: {
    width: 20,
    height: 20
  } as ImageStyle,

  DateContainer: {
    width: 86,
    backgroundColor: colors.palette.blue04,
    position: 'absolute',
    right: 0,
    bottom: 0,
    borderBottomRightRadius: 10,
    borderTopLeftRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
    height: 20,
  },
  Date: {
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.white,
    fontFamily: fonts.regular
  },

  HoleCardsContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  } as ViewStyle,

  cardIcon: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 2,
  } as ViewStyle,

  cardIconRitContainer: {
    flexDirection: 'column'
  } as ViewStyle,

  cardIconRIT: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 2,
  } as ViewStyle,

  AbsolutePosition: {
    position: 'absolute',
  } as ViewStyle,

  SelfCardsContainer: {
    flex: 1,
    flexDirection: 'column',
    paddingLeft: 10,
    justifyContent: 'center',
    alignItems: 'flex-start',
  } as ViewStyle,

  CommunityCardsContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-start',
  } as ViewStyle,

  FlopContainer: {
    flex: 3,
    flexDirection: 'column',
    alignItems: 'center'
  } as ViewStyle,

  TurnContainer: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center'
  } as ViewStyle,

  RiverContainer: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center'
  } as ViewStyle,

  GameTypeBadge: {
    minWidth: 62,
    minHeight: 16,
    position: 'absolute',
    top: -6,
    left: 28,
    borderRadius: 4,
    overflow: 'hidden',
    elevation: 1000,
  } as ViewStyle,

  GameTypeBadgeText: {
    lineHeight: 19,
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.medium,
  } as TextStyle,

  BlindsLabelText: {
    marginTop: 4
  },

  PoweredByContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
  } as ViewStyle,

  PoweredByText: {
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 18,
    color: isDark ? colors.palette.grey70 : colors.palette.greyCC,
  } as TextStyle,
})
