import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  SceneContainerStyle: {
    backgroundColor: colors.palette.white
  },
  TabBarIndicatorContainerStyle: {
    overflow: 'hidden'
  } as ViewStyle,

  TabBarLabelContainer: {
    alignItems: 'center'
  } as ViewStyle,

  TabBarLabel: {
    fontSize: 14,
    lineHeight: 16,
    fontFamily: fonts.regular,
    color: colors.palette.gre7A7,
  } as TextStyle,

  TabBarLabelFocused: {
    fontSize: 14,
    lineHeight: 16,
    fontFamily: fonts.semibold,
    color: colors.palette.blue04,
    marginHorizontal: -2
  } as TextStyle,

  TabBarStyle: {
    height: 44
  } as ViewStyle,

  TabBarIndicatorStyle: {
    backgroundColor: colors.palette.blue04,
    height: 2,
    borderTopRightRadius: 4,
    borderTopLeftRadius: 4,
    width: '25%',
    marginHorizontal: 16
  } as ViewStyle
})
