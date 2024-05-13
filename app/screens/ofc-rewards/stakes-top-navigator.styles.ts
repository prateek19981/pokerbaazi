import { fonts } from '@theme'
import { Device } from '@utils'
import { MaterialTopTabNavigationOptions } from '@react-navigation/material-top-tabs'
import { StyleSheet } from 'react-native'

export const TAB_BAR_TOURNEY_DETAILS_HEIGHT = 55
export const TAB_BAR_DEFAULT_HEIGHT = 62

export const makeStyles = (colors: any) => StyleSheet.create({
  ShimmerContainer: { top: 0 },
  LoaderContainer: { top: (Device.isIOS ? 106 : 112) + Device.statusBarHeight, backgroundColor: colors.palette.white }
})
export const makeTopTabBarScreenOptions = (colors: any, isDark: boolean, lazy = true, tabsVisibleInFirstView = 3, tabBarHeight = TAB_BAR_DEFAULT_HEIGHT, customOptions?: MaterialTopTabNavigationOptions): MaterialTopTabNavigationOptions => ({
  lazy,
  tabBarIndicatorStyle: {
    width: Device.screenWidth / tabsVisibleInFirstView,
    backgroundColor: colors.palette.blue67,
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
    width: Device.screenWidth / tabsVisibleInFirstView,
  },
  tabBarPressColor: colors.palette.transparent,
  tabBarBounces: true,
  tabBarScrollEnabled: true,
  tabBarItemStyle: {
    width: Device.screenWidth / tabsVisibleInFirstView,
  },
  tabBarStyle: {
    backgroundColor: colors.tabBarBackgroundColor,
    height: tabBarHeight,
    justifyContent: "center",
  },
  lazyPreloadDistance: 0,
  ...(customOptions || {})
})
