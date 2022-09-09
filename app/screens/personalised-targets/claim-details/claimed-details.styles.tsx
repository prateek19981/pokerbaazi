import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.headerColor,
  } as ViewStyle,
  InnerContainer: {
    margin: 40,
    marginTop: 20,
    marginHorizontal: 34,
    flex: 1
  } as ViewStyle,
  HeaderContainer: {
    backgroundColor: colors.headerColor,
  } as ViewStyle,

})
