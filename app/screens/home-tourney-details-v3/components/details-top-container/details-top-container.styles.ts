import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

const BORDER_RADIUS = 16
const IMAGE_ASPECT_RATIO = 238 / 52
const IMAGE_HEIGHT = 52
const IMAGE_WIDTH = IMAGE_HEIGHT * IMAGE_ASPECT_RATIO

export const makeStyles = createStyleSheet((colors, isDark) => ({
  Container: {
    borderRadius: BORDER_RADIUS,
    backgroundColor: colors.cardViewBackgroundColor,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E,
    alignItems: 'center'
  } as ViewStyle,

  TopGradient: {
    height: 52,
    width: '100%',
    borderTopLeftRadius: BORDER_RADIUS,
    borderTopRightRadius: BORDER_RADIUS,
    backgroundColor: colors.palette.greenF1F
  } as ViewStyle,

  TimeContainerTagImage: {
    marginTop: -IMAGE_HEIGHT / 2,
    width: IMAGE_WIDTH,
    height: IMAGE_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center'
  } as ImageStyle,

  HeadingTimeTitleContainer: {
    position: 'absolute',
    top: -12,
    height: 16,
    paddingHorizontal: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    backgroundColor: colors.palette.blue100
  } as ViewStyle,

  HeadingTimeTitle: {
    fontFamily: fonts.semibold,
    fontSize: 11,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle,

  TimeTextContainer: {
    paddingHorizontal: 12,
    backgroundColor: colors.palette.greyF2,
    marginVertical: 16,
    borderRadius: 12,
    alignSelf: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  TimeTitleContainer: {
    height: 28,
    alignSelf: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  TimeTitleSeparator: {
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.black05
  } as ViewStyle,

  TimeTitle: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.grey909
  } as TextStyle,

  TimeSubTitle: {
    color: colors.palette.grey45
  } as TextStyle,

  LateRegClosedText: {
    marginTop: 6,
    fontSize: 12,
    textAlign: 'center',
    fontFamily: fonts.medium,
    color: colors.palette.red515
  } as TextStyle,

  LevelContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    paddingTop: 8,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center'
  } as ViewStyle,

  TimeSecondItem: {
    flex: 0.333,
    alignItems: 'center'
  } as ViewStyle,

  TimeSecondItemLeft: {
    alignItems: 'flex-start',
    alignSelf: 'flex-start'
  } as ViewStyle,

  TimeSecondItemRight: {
    alignItems: 'flex-end',
    alignSelf: 'flex-end'
  } as ViewStyle,

  TextMinion: {
    marginTop: 4,
    fontSize: 12,
    color: isDark ? colors.cardViewSecondaryLabelColor : colors.palette.grey909,
    fontFamily: fonts.medium
  } as TextStyle,

  TextParagraph: {
    fontSize: 14,
    paddingLeft: 4,
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.semibold
  } as TextStyle,

  ActiveLevel: {
    fontFamily: fonts.semibold,
    color: colors.palette.green4E
  } as TextStyle,

  BuyinPrizeInfoContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    width: '100%',
    borderBottomLeftRadius: BORDER_RADIUS,
    borderBottomRightRadius: BORDER_RADIUS,
    backgroundColor: colors.palette.blueEDF
  } as ViewStyle,

  AICBuyinPrizeInfoContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    paddingTop: 30,
    width: '100%',
    borderBottomLeftRadius: BORDER_RADIUS,
    borderBottomRightRadius: BORDER_RADIUS,
    backgroundColor: colors.palette.blueEDF
  } as ViewStyle,

  BuyinPrizeInfoInnerContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  BuyinPrizeInfoImage: {
    height: 18,
    width: 18,
    marginRight: 4
  } as ImageStyle,

  PrizeImage: {
    width: 20,
    height: 20
  } as ImageStyle,

  PrizeValue: {
    color: colors.palette.orange805,
    fontSize: 16,
    textAlign: 'center',
    fontFamily: fonts.semibold
  } as TextStyle,

  PrizePointValue: {
    fontSize: 14
  } as TextStyle,

  BuyinLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  InfoIcon: {
    width: 12,
    height: 12,
    marginTop: 4,
    marginLeft: 4
  } as ImageStyle,

  BuyinBreakupContainer: {
    width: '100%',
    justifyContent: 'center'
  } as ViewStyle,

  RowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 30
  } as ViewStyle,

  LabelContainer: {
    justifyContent: 'center',
    height: '100%'
  } as ViewStyle,

  ValueContainer: {
    flexDirection: 'row',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  Label: {
    color: colors.palette.grey4D5,
    fontFamily: fonts.medium,
    fontSize: 14
  } as TextStyle,

  Value: {
    color: colors.palette.black212,
    fontFamily: fonts.semibold,
    fontSize: 14
  } as TextStyle,

  BuyinNoteContainer: {
    flex: 1,
    marginTop: 8,
    justifyContent: 'center',
    alignItems: 'flex-start'
  } as ViewStyle,

  BuyinNoteText: {
    color: colors.palette.grey909,
    fontFamily: fonts.medium,
    fontSize: 12
  } as TextStyle,

  StrikeThrough: {
    textDecorationLine: 'line-through',
    color: colors.palette.grey909,
    fontSize: 12,
    fontFamily: fonts.semibold,
    position: 'absolute',
    top: -15,
    width: 40,
    paddingLeft: 4
  } as TextStyle,

  MemberIcon: {
    width: 24,
    height: 22
  } as ImageStyle,

  AlertContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    width: '100%',
    borderRadius: BORDER_RADIUS,
    borderCurve: 'continuous',
    height: 45,
    gap: 4,
    marginTop: -20,
    zIndex: -1
  },
  SuccessAlert: {
    backgroundColor: colors.palette.successLight
  } as ViewStyle,

  ErrorAlert: {
    backgroundColor: colors.palette.greyF2
  } as ViewStyle,

  AlertText: {
    fontSize: 12,
    color: colors.palette.grey909,
    marginBottom: 6
  } as TextStyle,

  ToolTipTextValueStrike: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.grey909,
    textDecorationLine: 'line-through',
    marginRight: 5
  } as TextStyle,

  DiscountChipContainer: {
    marginTop: 14
  } as ViewStyle,

  AICBuyinPrizeInfoInnerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8
  } as ViewStyle,

  WarningSign: {
    height: 12,
    width: 12,
    marginBottom: 8
  } as ImageStyle,

  AIColumn: {
    flexDirection: 'column'
  } as ViewStyle,

  EntriesModalRowContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 30
  } as ViewStyle,

  EntriesModalRowValue: {
    flex: 1,
    flexDirection: 'row',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'flex-end'
  } as ViewStyle,

  EntriesLabel: {
    color: colors.palette.gre7A7,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 14
  } as TextStyle,

  EntriesValue: {
    color: colors.palette.black00,
    fontFamily: fonts.semibold,
    fontSize: 12,
    lineHeight: 14
  } as TextStyle,

  RegistrationText: {
    flex: 1,
    color: colors.palette.grey4D5,
    fontSize: 12,
    fontFamily: fonts.medium,
    textAlign: 'center'
  } as TextStyle

}))
