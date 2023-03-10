import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flexGrow: 1,
    backgroundColor: colors.palette.black24,
  } as ViewStyle,

  FlatListContainer: {
    flex: 1,
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.palette.black24,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.grey31,
    marginBottom: 10,
  },

})
