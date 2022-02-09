import { StyleSheet } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  down: {
    transform: [{ rotate: '180deg' }],
    backgroundColor: colors.screenBackgroundColorLow,
  },
  triangle: {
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
  },
  container: {
    flex: 1,
  },
  closeOnlyOnBackdropPressViewWrapper: {
    position: 'absolute',
  },
})
