import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { MaterialTopTabNavigationOptions } from '@react-navigation/material-top-tabs'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const TAB_BAR_TOURNEY_DETAILS_HEIGHT = 55
export const TAB_BAR_DEFAULT_HEIGHT = 46
const TOP_MARGIN = 40

type MyTicketsNavColors = {
  tabBarActiveIndicatorColor: string
  tabBarActiveTextColor: string
  tabBarInactiveTextColor: string
  tabBarBackgroundColor: string
  palette: {
    transparent: string
    black: string
  }
}

export const myTicketsNavStyles = (
  colors: MyTicketsNavColors,
  lazy = true,
  tabsVisibleInFirstView = 2,
  tabBarHeight = TAB_BAR_DEFAULT_HEIGHT,
  customOptions?: MaterialTopTabNavigationOptions
): MaterialTopTabNavigationOptions => ({
  lazy,
  tabBarIndicatorStyle: {
    backgroundColor: colors.tabBarActiveIndicatorColor,
    width: Device.screenWidth / 4 + 24,
    height: 4,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    marginLeft: (Device.screenWidth / 2 - Device.screenWidth / 4) / 2 - 12
  },
  tabBarActiveTintColor: colors.tabBarActiveTextColor,
  tabBarInactiveTintColor: colors.tabBarInactiveTextColor,
  tabBarLabelStyle: {
    fontSize: 14,
    lineHeight: 16,
    fontFamily: fonts.regular,
    justifyContent: 'center',
    alignItems: 'center',
    width: Device.screenWidth / tabsVisibleInFirstView,
    textTransform: 'none'
  },
  tabBarPressColor: colors.palette.transparent,
  tabBarScrollEnabled: true,
  tabBarItemStyle: {
    width: Device.screenWidth / tabsVisibleInFirstView
  },
  tabBarStyle: {
    backgroundColor: colors.tabBarBackgroundColor,
    height: tabBarHeight,
    shadowColor: colors.palette.black,
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,

    elevation: 2
  },
  lazyPreloadDistance: 0,
  ...(customOptions || {})
})

export const viewStyles = StyleSheet.create({

  Container: {
    flex: 1
  } as ViewStyle,

  Navigator: {
    height: Device.screenHeight
  } as ViewStyle,

  TabText: {
    fontFamily: fonts.regular
  } as ViewStyle,

  ActiveTabText: {
    fontFamily: fonts.semibold,
    width: Device.screenWidth / 2
  } as ViewStyle,

  TabBadgeContainer: {
    borderRadius: 16,
    backgroundColor: colors.palette.redC1,
    marginHorizontal: 4,
    padding: 2,
    paddingHorizontal: Device.isIOS ? 6 : 7,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  TabBadge: {
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.medium
  } as TextStyle,

  HistoryTab: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  HistoryDescriptionContainer: {
    borderWidth: 0.5,
    borderColor: colors.palette.greyDA,
    shadowOffset: {
      width: 4,
      height: 4
    },
    shadowOpacity: 0.4,
    shadowColor: colors.palette.greyDA,
    shadowRadius: 4,
    marginLeft: -Device.screenWidth / 4
  } as ViewStyle,

  HistoryDescriptionText: {
    flex: 1,
    fontSize: 12,
    fontFamily: fonts.regular
  } as TextStyle,

  CrossIcon: {
    marginTop: Device.isIOS ? 2 : 4
  } as ImageStyle,

  HistoryDescriptionView: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: Device.isIOS ? -2 : -3
  } as ViewStyle,

  InitialLayout: {
    height: 44,
    width: Device.screenWidth
  },

  NudgeContainer: {
    position: 'absolute',
    top: TOP_MARGIN,
    alignItems: 'flex-end',
    width: Device.screenWidth,
    paddingHorizontal: Device.screenAspectRatio * 18
  } as ViewStyle,

  TooltipContainer: {
    width: 180,
    height: 66,
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingTop: 10,
    shadowOffset: {
      width: 0,
      height: 0
    },
    shadowColor: colors.palette.black00,
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2
  } as ImageStyle

})
