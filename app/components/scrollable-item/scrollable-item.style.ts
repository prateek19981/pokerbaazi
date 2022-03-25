import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    zIndex: 5,
    backgroundColor: colors.cardViewBackgroundColor
  } as ViewStyle,

  BelowButton: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    top: 0,
    zIndex: 1,
  }
})
