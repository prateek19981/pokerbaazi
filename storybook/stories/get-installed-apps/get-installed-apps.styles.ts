import { StyleSheet, Platform, StatusBar, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },

  CardViewStyle: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginHorizontal: 16,
    marginBottom: 10,
  } as ViewStyle,

  SystemAppTextStyle: {
    color: colors.palette.red4E,
  } as TextStyle,

  UserAppTextStyle: {
    color: colors.palette.green22,
  } as TextStyle,

  PackageNameTextStyle: {
    fontSize: 10,
    marginTop: 4,
    fontFamily: fonts.regular,
  } as TextStyle,

  AppNameTextStyle: {
    fontSize: 16,
    fontFamily: fonts.medium,
  } as TextStyle,

})
