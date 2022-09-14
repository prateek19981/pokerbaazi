import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.blue2SK,
  } as ViewStyle,

  ContentContainer: {
    flex: 1,
  } as ViewStyle,

})
