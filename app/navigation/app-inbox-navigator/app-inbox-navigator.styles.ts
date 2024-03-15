import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  SceneContainerStyle: {
    backgroundColor: colors.palette.blue01F,
  } as ViewStyle,

  TabbarLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  TabbarLabelFocused: {
    fontSize: 14,
    lineHeight: 16,
    fontFamily: fonts.semibold,
    color: colors.palette.blue04,
  } as TextStyle,

  TabbarLabelNotFocused: {
    fontSize: 14,
    lineHeight: 16,
    fontFamily: fonts.regular,
    color: colors.palette.gre7A7,
  } as TextStyle,

  BadgeContainer: {
    marginLeft: 4,
    backgroundColor: colors.palette.red,
    borderRadius: 10,
    width: 16,
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  } as ViewStyle,

  BadgeContainerEmpty: {
    marginLeft: 4,
    borderRadius: 10,
    width: 0,
    height: 1,
  } as ViewStyle,

  UnreadValue: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 10,
    lineHeight: 12,
  } as TextStyle,

  InitialLayout: {
    width: Device.windowWidth
  },

  TabBarIndicatorContainerStyle: {
    overflow: 'hidden'
  } as ViewStyle,

  TabBarStyle: {
    height: 46,
  } as ViewStyle,

  TabBarIndicatorStyle: {
    backgroundColor: colors.palette.blue04,
    borderRadius: 4,
    height: 8,
    bottom: -4,
  } as ViewStyle,
})
