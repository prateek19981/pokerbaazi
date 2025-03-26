import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

const BORDER_RADIUS = 12

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    marginTop: 16,
    borderRadius: BORDER_RADIUS,
    backgroundColor: colors.cardViewBackgroundColor,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E,
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10
  } as ViewStyle,

  ContentContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 40
  } as ViewStyle,

  ItemSeparator: {
    width: '100%',
    alignSelf: 'center',
    position: 'absolute',
    bottom: 0,
    backgroundColor: isDark ? colors.palette.grey36 : colors.palette.greyEDF,
    height: 1
  } as ViewStyle,

  LabelContainer: {
    // backgroundColor: 'red',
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
    color: colors.palette.grey909,
    fontFamily: fonts.medium,
    fontSize: 12
  } as TextStyle,

  Value: {
    color: colors.palette.black212,
    fontFamily: fonts.medium,
    fontSize: 12
  } as TextStyle,

  ValueSecondary: {

  } as TextStyle,

  ValueSecondaryBB: {
    fontSize: 10
  } as TextStyle
})
