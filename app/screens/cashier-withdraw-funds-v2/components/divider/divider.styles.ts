import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    Divider: {
      padding: 0.4,
      backgroundColor: isDark ? colors.palette.white20 : colors.palette.white,
    } as ViewStyle,
  })
