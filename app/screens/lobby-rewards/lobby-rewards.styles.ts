import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
  } as ViewStyle,

  ScreenContainer: {
    flexGrow: 1,
  } as ViewStyle,

  NavigationContainer: {
    flexGrow: 1,
    // height: Device.screenHeight - 170,
  } as ViewStyle,

  RightComponentText: {
    fontFamily: fonts.light,
    fontSize: 11,
    lineHeight: 13,
    color: colors.palette.blueDB,
    textDecorationLine: 'underline'
  } as TextStyle,

})
