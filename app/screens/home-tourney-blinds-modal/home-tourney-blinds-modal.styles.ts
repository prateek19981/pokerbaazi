import { colors as defaultColors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const CURRENT_LEVEL_COLORS = [defaultColors.palette.blueDCF, defaultColors.palette.blue7C]
export const REBUY_LEVEL_COLORS = [defaultColors.palette.yellowED, defaultColors.palette.yellow72]
export const LEVEL_COLORS = [defaultColors.palette.transparent, defaultColors.palette.transparent]
export const ITEM_HEIGHT = 50
const ARROW_WIDTH = 10

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
    justifyContent: 'flex-start'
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

  Header: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyA7
  } as ViewStyle,

  HeaderBlind: {
    height: 40,
    flexDirection: 'row',
    borderBottomWidth: 1,
    backgroundColor: isDark ? colors.headerColor : colors.palette.white,
    borderBottomColor: isDark ? colors.headerColor : colors.palette.greyA7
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

  SpecialLevelText: {
    marginTop: 2,
    textAlign: 'right',
    color: colors.palette.black00,
    fontSize: 11,
    fontFamily: fonts.medium
  } as TextStyle,

  ItemSeparator: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: Device.screenWidth,
    backgroundColor: isDark ? colors.palette.grey36 : colors.palette.greyE6,
    height: 1
  } as ViewStyle,

  Row: {
    flexDirection: 'row',
    borderBottomColor: isDark ? colors.palette.grey21 : colors.palette.greyE6,
    borderBottomWidth: 1
  } as ViewStyle,

  TableItemContainer: {
    flexDirection: 'row',
    height: ITEM_HEIGHT
  } as ViewStyle,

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

  ColumnAnte: {
    flex: 0,
    width: 70,
    alignItems: 'flex-end'
  } as ViewStyle,

  ColumnBlindsUp: {
    flex: 0,
    width: 90
  } as ViewStyle,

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
})
