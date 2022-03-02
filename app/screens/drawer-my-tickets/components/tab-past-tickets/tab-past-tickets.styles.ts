import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,
  Filters: {
    marginLeft: 20,
    marginTop: 20,
    marginBottom: 5
  } as ViewStyle
})
