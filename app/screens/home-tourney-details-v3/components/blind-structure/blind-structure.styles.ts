import { TOURNEY_DETAILS_SCREENS_PADDING } from '@constants'
import { createStyleSheet, colors as defaultColors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const CURRENT_LEVEL_COLORS = [defaultColors.palette.blueDCF, defaultColors.palette.blue8C, defaultColors.palette.blueDCF]
export const REBUY_LEVEL_COLORS = [defaultColors.palette.green046, defaultColors.palette.green0F5, defaultColors.palette.green046]
export const MULTI_DAY_LEVEL_COLOR = [defaultColors.palette.goldF7C, defaultColors.palette.goldF7B, defaultColors.palette.goldF7C]
export const LEVEL_COLORS = [defaultColors.palette.transparent, defaultColors.palette.transparent]
export const ITEM_HEIGHT = 44
export const SPECIAL_LEVEL_LABEL_HEIGHT = 30
const ARROW_WIDTH = 10

export const makeStyles = createStyleSheet((colors, isDark) => ({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
    paddingTop: TOURNEY_DETAILS_SCREENS_PADDING
  } as ViewStyle,

  HeaderContainer: {
    marginTop: 12
  } as ViewStyle,

  ErrorLottieTopMargin: {
    justifyContent: 'center',
    marginTop: 100
  } as ViewStyle,

  ListHeaderContainerStyle: {
    marginTop: 0
  } as ViewStyle,

  ModalContainer: {} as ViewStyle,

  BlindStructure: {
    height: 31,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
    marginHorizontal: 20
  } as ViewStyle,

  BlindStructureTitle: {
    fontSize: 16,
    color: colors.palette.black24,
    fontFamily: fonts.medium
  } as TextStyle,

  ListContainer: {
    width: '100%',
    height: '100%',
    paddingBottom: 20
  } as ViewStyle,

  CloseButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 6,
    paddingTop: 15
  } as ViewStyle,

  CloseHandleContainer: {
    backgroundColor: colors.palette.grey9D,
    height: 4,
    width: 32,
    borderRadius: 5,
    alignSelf: 'center'
  } as ViewStyle,

  HeaderBlind: {
    height: 36,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: isDark ? colors.headerColor : colors.screenBackgroundColorLow,
    borderTopWidth: 1,
    borderTopColor: isDark ? colors.headerColor : colors.palette.black05
  } as ViewStyle,
  TitleText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    paddingLeft: 4
  } as TextStyle,

  FlatListStyle: {
    paddingBottom: 200
  } as ViewStyle,

  ItemSeparator: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: Device.screenWidth,
    backgroundColor: isDark ? colors.palette.grey36 : colors.palette.greyE9E,
    height: 1
  } as ViewStyle,

  TableItemContainer: {
    height: ITEM_HEIGHT,
    justifyContent: 'center',
    backgroundColor: colors.screenBackgroundColorHigh
  } as ViewStyle,

  PaddingRight: {
    paddingRight: 30
  } as ViewStyle,

  TableSpecialItemContainer: {
    height: ITEM_HEIGHT + SPECIAL_LEVEL_LABEL_HEIGHT,
    backgroundColor: colors.screenBackgroundColorHigh
  } as ViewStyle,

  TableRebuyItemContainer: {
    backgroundColor: colors.palette.mintGreen
  } as ViewStyle,

  TableCurrentItemContainer: {
    backgroundColor: colors.palette.blueEDF
  } as ViewStyle,

  TableMultiDayItemContainer: {
    backgroundColor: colors.palette.yellowAED
  } as ViewStyle,

  TableItemInnerContainer: {
    flex: 1,
    flexDirection: 'row'
  } as ViewStyle,

  TableSpecialItemLabelContainer: {
    height: SPECIAL_LEVEL_LABEL_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  TableSpecialItemLabelText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.black00
  } as ViewStyle,

  TableItemCurrentArrow: {
    position: 'absolute',
    top: (ITEM_HEIGHT - ARROW_WIDTH * 1.5) / 2,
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
    borderBottomColor: colors.palette.blue2F,
    transform: [{ rotate: '90deg' }]
  } as ViewStyle,

  TableItemCurrentArrowRebuy: {
    borderBottomColor: colors.palette.yellow42
  } as ViewStyle,

  Column: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ColumnLevel: {
    flex: 0,
    width: 70
  } as ViewStyle,

  ColumnBlinds: {
    alignItems: 'flex-end'
  } as ViewStyle,

  ColumnStartingStack: {
    flex: 0,
    width: 140,
    paddingLeft: 30,
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  StartingStackChip: {
    width: 16,
    height: 16,
    marginRight: 4
  } as ImageStyle,

  Minion: {
    fontSize: 12,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey71,
    fontFamily: fonts.medium
  },

  Paragraph: {
    fontSize: 13,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.whiteEA : colors.palette.black00
  } as TextStyle,

  ParagraphSecondary: {
    color: colors.palette.grey909,
    fontSize: 10
  } as TextStyle,

  ParagraphBB: {
    fontSize: 10
  } as TextStyle,

  Empty: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 250
  } as ViewStyle,

  H45: {
    height: 45
  },

  H55: {
    height: 55
  }
}))
