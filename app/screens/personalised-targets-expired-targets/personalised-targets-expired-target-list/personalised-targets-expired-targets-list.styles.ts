import { StyleSheet, ViewStyle } from 'react-native'

// FIXME - DARK THEME NOT HANDLED

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    Header: {
      backgroundColor: colors.palette.transparent,
    } as ViewStyle,

    Container: {
      flexGrow: 1,
      backgroundColor: colors.palette.blue092,
    } as ViewStyle,

    ExpiredTargetListContainer: {
      flex: 1,
      marginBottom: 16,
    } as ViewStyle,

    ActivityIndicator: {
      marginVertical: 20,
    } as ViewStyle,
  })
