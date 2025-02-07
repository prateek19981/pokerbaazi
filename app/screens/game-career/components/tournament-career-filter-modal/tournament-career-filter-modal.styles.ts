import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const MENU_ITEM_HEIGHT = 48
const MODAL_BORDER_RADIUS = 16
const MODAL_MARGIN_HORIZONTAL = 0
const MODAL_MAX_WIDTH = Device.screenWidth > 500 ? 500 : Device.screenWidth
const MODAL_WIDTH = MODAL_MAX_WIDTH - (2 * MODAL_MARGIN_HORIZONTAL)

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center'
  } as ViewStyle,

  ContentContainer: {
    backgroundColor: colors.screenBackgroundColorHigh,
    borderTopLeftRadius: MODAL_BORDER_RADIUS,
    borderTopRightRadius: MODAL_BORDER_RADIUS,
    width: MODAL_WIDTH
  } as ViewStyle,

  ContentHeaderContainer: {
    height: 53,
    paddingLeft: 16,
    justifyContent: 'center'
  } as ViewStyle,

  ContentHeader: {
    fontWeight: '500',
    fontSize: 16,
    lineHeight: 21,
    color: colors.palette.black212,
    fontFamily: fonts.medium
  } as TextStyle,

  RadioGroupContainer: {} as ViewStyle,

  CheckBoxDivider: {
    height: 0.5,
    backgroundColor: colors.palette.grey158
  } as ViewStyle,

  SelectionContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    height: 50,
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  SelectionTitle: {
    fontSize: 14,
    fontFamily: fonts.medium,
    lineHeight: 16,
    color: colors.palette.black212
  } as TextStyle,

  SelectionTitleChecked: {
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.white : colors.palette.black00
  } as TextStyle
})
