import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'
import { TABS_MIN_WIDTH, TABS_VISIBLE_IN_SCREEN } from '@constants'

export const makeStyles = (colors: any, tabsVisibleInFirstView = TABS_VISIBLE_IN_SCREEN) =>
  StyleSheet.create({
    TabBarNameFocused: {
      textTransform: 'capitalize',
      fontSize: 16,
      color: colors.palette.white,
      lineHeight: 16,
      fontFamily: fonts.bold,
    } as TextStyle,
    TabBarNameDefault: {
      textTransform: 'capitalize',
      fontSize: 16,
      opacity: 0.4,
      color: colors.palette.white,
      lineHeight: 16,
      fontFamily: fonts.medium,
    } as TextStyle,
    TabBarStackFocused: {
      fontSize: 10,
      color: colors.palette.white,
      fontFamily: fonts.bold,
      lineHeight: 12,
      paddingTop: 8,
      letterSpacing: 0.05,
    } as TextStyle,
    TabBarStackDefault: {
      fontSize: 10,
      color: colors.palette.white,
      opacity: 0.4,
      lineHeight: 12,
      paddingTop: 8,
      letterSpacing: 0.05,
    } as TextStyle,
    PerPoint: {
      fontSize: 10,
      color: colors.palette.white,
      opacity: 0.6,
      lineHeight: 12,
      paddingTop: 0.5,
      letterSpacing: 0.04,
    } as TextStyle,
    PerPointNotFocused: {
      opacity: 0.4,
    } as TextStyle,
    TabBarContainer: {
      alignItems: 'center',
      justifyContent: 'flex-start',
      position: 'relative',
      top: -4,
      width: Math.max(Device.screenWidth / tabsVisibleInFirstView, TABS_MIN_WIDTH)
    } as ViewStyle,
  })
