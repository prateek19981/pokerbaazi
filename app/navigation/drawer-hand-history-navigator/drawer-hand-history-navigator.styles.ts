import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  TabBarLabelContainer: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: Device.screenWidth / 3
  } as ViewStyle,

  TabBarLabel: {
    textAlign: 'center',
    color: colors.palette.gre7A7,
    lineHeight: 16,
    letterSpacing: 0.056
  } as TextStyle,

  TabBarLabelFocused: {
    lineHeight: 16,
    fontFamily: fonts.semibold,
    color: colors.palette.blue04
  } as TextStyle
})
