import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Down: {
    transform: [{ rotate: '180deg' }],
    // backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  Triangle: {
    width: 0,
    height: 0,
    backgroundColor: colors.palette.transparent,
    borderStyle: 'solid',
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderBottomWidth: 15,
    borderLeftColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent,
    borderBottomColor: colors.palette.white,
  } as ViewStyle,

  Container: {
    flex: 1,
  } as ViewStyle,

  CloseOnlyOnBackdropPressViewWrapper: {
    position: 'absolute',
  } as ViewStyle,

  PointerContainer: {
    position: 'absolute',
  } as ViewStyle

})
