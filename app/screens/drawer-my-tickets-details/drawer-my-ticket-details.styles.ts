import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors, isDark) => StyleSheet.create({
  Container: {
    backgroundColor: colors.screenBackgroundColorLow,
    flex: 1,
    height: '100%',
  } as ViewStyle
})
