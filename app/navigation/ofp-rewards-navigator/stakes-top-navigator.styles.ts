import { fonts } from '@theme'
import { Device } from '@utils'
import { MaterialTopTabNavigationOptions } from '@react-navigation/material-top-tabs'
import { StyleSheet } from 'react-native'
import { TABS_MIN_WIDTH } from '@constants'

export const TAB_BAR_DEFAULT_HEIGHT = 62

export const makeStyles = (colors: any) => StyleSheet.create({
  ShimmerContainer: { top: 0 },
  LoaderContainer: { top: (Device.isIOS ? 106 : 112) + Device.statusBarHeight, backgroundColor: colors.palette.white }
})
export const makeTopTabBarScreenOptions = (colors: any, isDark: boolean, lazy = true, tabsVisibleInFirstView = 3, tabBarHeight = TAB_BAR_DEFAULT_HEIGHT, customOptions?: MaterialTopTabNavigationOptions): MaterialTopTabNavigationOptions => ({
  lazy,
  tabBarIndicatorStyle: {
    width: Math.max(Device.screenWidth / tabsVisibleInFirstView, TABS_MIN_WIDTH),
    backgroundColor: colors.palette.white,
    height: 4,
    borderTopStartRadius: 5,
    borderTopEndRadius: 5,
  },
  tabBarActiveTintColor: colors.tabBarActiveTextColor,
  tabBarInactiveTintColor: colors.tabBarInactiveTextColor,
  tabBarLabelStyle: {
    textTransform: 'capitalize',
    fontSize: 16,
    fontFamily: fonts.regular,
    justifyContent: 'center',
    alignItems: 'center',
    width: Math.max(Device.screenWidth / tabsVisibleInFirstView, TABS_MIN_WIDTH),
  },
  tabBarPressColor: colors.palette.blue67,
  tabBarBounces: true,
  tabBarScrollEnabled: true,
  tabBarItemStyle: {
    width: Math.max(Device.screenWidth / tabsVisibleInFirstView, TABS_MIN_WIDTH),
  },
  tabBarStyle: {
    backgroundColor: colors.palette.blue67,
    height: tabBarHeight,
    justifyContent: "center",
  },
  lazyPreloadDistance: 0,
  ...(customOptions || {})
})
