import { colors, fonts, useTheme } from '@theme'
import { Device } from '@utils'
import { MaterialTopTabNavigationOptions } from '@react-navigation/material-top-tabs'



export const makeMyCareerTopTabBarScreenOptions = (lazy = true, tabsVisibleInFirstView = 2): MaterialTopTabNavigationOptions => ({
  lazy: lazy,
  tabBarIndicatorStyle: {
    backgroundColor: colors.palette.white,
    width: Device.screenWidth / tabsVisibleInFirstView,
    // marginHorizontal: TAB_INDICATOR_MARGIN,
  },
  tabBarActiveTintColor: colors.palette.white,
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
    backgroundColor: colors.palette.black00
  },
})
