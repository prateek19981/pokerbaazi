import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { TOURNEY_MODAL_WIDTH } from '../../../constants'

export const ITEM_HEIGHT = 40
export const ITEM_HEIGHT_SPECIAL = ITEM_HEIGHT + 30
export const ITEM_HEIGHT_MTD = ITEM_HEIGHT + 15
const ARROW_WIDTH = 6
const LEVEL_LEFT_PADDING = 20
const LEVEL_WIDTH = 66
const ANTE_WIDTH = 66
const TIME_WIDTH = 66

export const styles = StyleSheet.create({
  ListHeader: {
    height: 30,
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: TOURNEY_MODAL_WIDTH
  } as ViewStyle,

  HeaderText: {
    fontSize: 11,
    color: colors.palette.greyb3,
    fontFamily: fonts.medium
  } as TextStyle,

  LevelHeader: {
    width: LEVEL_WIDTH,
    paddingLeft: LEVEL_LEFT_PADDING,
    textAlign: 'left'
  } as TextStyle,

  BlindsHeader: {
    flex: 1,
    textAlign: 'left'
  } as ViewStyle,

  AnteHeader: {
    width: ANTE_WIDTH,
    textAlign: 'left'
  } as TextStyle,

  MinsHeader: {
    width: TIME_WIDTH,
    textAlign: 'left'
  } as ViewStyle,

  ListContainer: {
    backgroundColor: colors.sideDrawerContentBackgroundColorV2
  } as ViewStyle,

  FlashListContentContainer: {
    paddingBottom: 30
  } as ViewStyle,

  ListText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 14,
    color: colors.palette.white
  } as TextStyle,

  AnteLabel: {
    width: ANTE_WIDTH,
    textAlign: 'left',
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  PeriodLabel: {
    width: TIME_WIDTH,
    textAlign: 'left',
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  SmallBlindLabel: {
    flex: 1,
    textAlign: 'left',
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  LevelLabel: {
    width: LEVEL_WIDTH,
    paddingLeft: LEVEL_LEFT_PADDING,
    textAlign: 'left',
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  SubContainer: {
    height: ITEM_HEIGHT,
    overflow: 'hidden',
    width: TOURNEY_MODAL_WIDTH
  } as ViewStyle,

  SubContainerSpecial: {
    height: ITEM_HEIGHT_SPECIAL,
    borderWidth: 1,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.green04,
    borderColor: colors.palette.green04,
    borderRadius: 8
  } as ViewStyle,

  SubContainerMtd: {
    height: ITEM_HEIGHT_SPECIAL,
    borderWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.palette.goldC6,
    borderRadius: 8
  } as ViewStyle,

  SubInnerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: ITEM_HEIGHT
  } as ViewStyle,

  SubInnerContainerQualifier: {
    width: TOURNEY_MODAL_WIDTH,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.goldC6,
    borderRadius: 0,
    height: 15
  } as ViewStyle,

  SubInnerContainerQualifierText: {
    textAlign: 'center',
    fontSize: 11,
    fontFamily: fonts.medium,
    color: colors.palette.black00
  } as TextStyle,

  SubInnerContainerSpecial: {
    width: '100%',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.green04
  } as ViewStyle,

  SubInnerContainerSpecialText: {
    textAlign: 'center',
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  TableItemCurrentArrow: {
    position: 'absolute',
    top: (ITEM_HEIGHT - (ARROW_WIDTH * 1.5)) / 2,
    left: -ARROW_WIDTH / 2,
    width: 0,
    height: 0,
    backgroundColor: colors.palette.transparent,
    borderStyle: 'solid',
    borderLeftWidth: ARROW_WIDTH,
    borderRightWidth: ARROW_WIDTH,
    borderBottomWidth: ARROW_WIDTH,
    borderLeftColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent,
    borderBottomColor: colors.palette.blue33A,
    transform: [{ rotate: '90deg' }]
  } as ViewStyle,

  EmptyListContainer: {
    width: TOURNEY_MODAL_WIDTH,
    flex: 1,
    backgroundColor: colors.sideDrawerContentBackgroundColorV2,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 50
  } as ViewStyle,

  HighlightText: {
    fontFamily: fonts.semibold,
    color: colors.palette.blue33A
  } as TextStyle,

  ItemSeparator: {
    position: 'absolute',
    bottom: 0,
    backgroundColor: colors.palette.white008,
    height: 1,
    width: TOURNEY_MODAL_WIDTH - 24,
    marginLeft: 12
  } as ViewStyle
})
