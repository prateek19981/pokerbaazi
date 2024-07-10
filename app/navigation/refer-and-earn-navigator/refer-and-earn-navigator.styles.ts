import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  TabbarLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  TabbarLabelFocused: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  TabbarLabelNotFocused: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.greyD3D
  } as TextStyle,

  TabBarStyle: {
    backgroundColor: colors.palette.blue04,
    height: 46,
  } as ViewStyle,

  TabBarIndicatorContainerStyle: {
    overflow: 'hidden'
  } as ViewStyle,

  TabBarIndicatorStyle: {
    backgroundColor: colors.palette.white,
    borderRadius: 4,
    height: 8,
    bottom: -4,
  } as ViewStyle,
})
