import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs'
import { HEADER_HEIGHT } from '@components'
import { Device } from '@baazi-games/rn-utils-device'

export const styles = StyleSheet.create({
  SceneContainerStyle: {
    backgroundColor: colors.palette.blue01F,
  } as ViewStyle,

  TabBarStyle: {
    backgroundColor: colors.palette.transparent,
    height: HEADER_HEIGHT,
    paddingTop: Device.statusBarHeight,
    position: 'absolute',
    top: 0,
    left: 0,
    width: Device.screenWidth,
  } as ViewStyle,

  TabBarIndicatorStyle: {
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  TabLabelContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  TabIcon: {
    width: 22,
    height: 22,
  },

  TabLabel: {
    marginLeft: 12,
    fontFamily: fonts.medium,
    fontSize: 16,
    textTransform: 'none',
    color: colors.tabBarInactiveTextColor
  } as TextStyle,

  TabLabelFocused: {
    color: colors.palette.white,
  } as TextStyle,
})

export const TabBarOptions: BottomTabNavigationOptions = {
  tabBarAllowFontScaling: false,
  tabBarShowLabel: false,
  lazy: true,
  headerShown: false,
  unmountOnBlur: true,
}
