import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  DepositTimerBackground: {
    position: 'absolute',
    top: -1,
    right: -3,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingBottom: 8,
    paddingTop: 2
  },
  DepositTimer: {
    fontSize: 10,
    color: colors.palette.redF27
  },
})
