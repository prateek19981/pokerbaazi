import { fonts } from '@theme'
import { Device } from '@utils'
import { MaterialTopTabNavigationOptions } from '@react-navigation/material-top-tabs'

export const TAB_BAR_TOURNEY_DETAILS_HEIGHT = 55
export const TAB_BAR_DEFAULT_HEIGHT = 46

export const makeMyLeaderboardScreenOptions = (colors: any, isDark: boolean, lazy = true, tabsVisibleInFirstView = 2, tabBarHeight = TAB_BAR_DEFAULT_HEIGHT): MaterialTopTabNavigationOptions => ({
  lazy,
  tabBarIndicatorStyle: {
    backgroundColor: colors.text,
    width: Device.screenWidth / tabsVisibleInFirstView,
    // marginHorizontal: TAB_INDICATOR_MARGIN,
  },
  tabBarActiveTintColor: colors.text,
  tabBarInactiveTintColor: colors.tabBarInactiveTextColor,
  tabBarLabelStyle: {
    fontSize: 12,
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
    backgroundColor: colors.palette.black18,
    height: tabBarHeight,
  },
  lazyPreloadDistance: 0
})
