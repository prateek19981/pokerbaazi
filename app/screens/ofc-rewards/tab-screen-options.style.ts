import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const TAB_BAR_MARGIN = 20
export const TAB_BAR_HEIGHT = 40
export const tabBarWidth = Device.screenWidth - TAB_BAR_MARGIN * 2
export const PAGE_WIDTH = Device.screenWidth

export const makeStyles = (colors: any, tabsVisibleInFirstView = 3) =>
  StyleSheet.create({
    TabBarNameFocused: {
      textTransform: 'capitalize',
      fontSize: 16,
      color: colors.tabBarActiveTextColor,
      lineHeight: 16,
      fontFamily: fonts.bold,
    } as TextStyle,
    TabBarNameDefault: {
      textTransform: 'capitalize',
      fontSize: 16,
      color: colors.palette.grey646,
      lineHeight: 16,
      fontFamily: fonts.medium,
    } as TextStyle,
    TabBarStackFocused: {
      fontSize: 10,
      color: colors.tabBarActiveTextColor,
      fontFamily: fonts.semibold,
      lineHeight: 16,
      paddingTop: 1.54,
      letterSpacing: 0.05,
    } as TextStyle,
    TabBarStackDefault: {
      fontSize: 10,
      color: colors.palette.gre7A7,
      lineHeight: 16,
      paddingTop: 1.54,
      letterSpacing: 0.05,
    } as TextStyle,
    TabBarContainer: {
      alignItems: 'center',
      width: Device.screenWidth / tabsVisibleInFirstView,
    } as ViewStyle,
  })
