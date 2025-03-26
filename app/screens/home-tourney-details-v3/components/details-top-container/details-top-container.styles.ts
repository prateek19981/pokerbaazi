import { fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

const BORDER_RADIUS = 12
const IMAGE_ASPECT_RATIO = 238 / 52
const IMAGE_HEIGHT = 52
const IMAGE_WIDTH = IMAGE_HEIGHT * IMAGE_ASPECT_RATIO

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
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

  LevelContainer: {
    height: 70,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  TimeSecondItem: {
    flex: 1,
    alignItems: 'center'
  } as ViewStyle,

  TextMinion: {
    marginTop: 4,
    fontSize: 12,
    color: isDark ? colors.cardViewSecondaryLabelColor : colors.palette.grey909,
    fontFamily: fonts.medium
  } as TextStyle,

  TextParagraph: {
    fontSize: 14,
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.semibold
  } as TextStyle,

  ActiveLevel: {
    color: colors.palette.green4E
  } as TextStyle,

  BuyinContainerStyle: {
    width: '100%',
    height: 70,
    borderBottomLeftRadius: BORDER_RADIUS,
    borderBottomRightRadius: BORDER_RADIUS,
    backgroundColor: colors.palette.blueEDF
  } as ViewStyle,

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
    flex: 1,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'flex-end'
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
  } as TextStyle
})
