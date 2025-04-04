import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts, palette } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'
import { POKER_TV_SERIES_TAB_BAR_HEIGHT } from '@constants'

export const TAB_BAR_TABS_HEIGHT = 42
export const styles = StyleSheet.create({
  Container: {
    bottom: 0,
    flexDirection: 'row',
    height: TAB_BAR_TABS_HEIGHT,
    backgroundColor: palette.black0F,
    flex: 1,
    width: Device.screenWidth,
    borderColor: palette.white1A,
    borderBottomWidth: 1
  } as ViewStyle,

  TabBarButton: {
    backgroundColor: colors.palette.transparent,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16
  } as ViewStyle,

  TabBarButtonFocused: {
    borderBottomWidth: 3,
    bottom: -1.5,
    borderColor: colors.palette.white
  } as ViewStyle,

  TabLabel: {
    fontSize: 14,
    textTransform: 'none',
    fontFamily: fonts.regular,
    color: colors.tabBarInactiveTextColor
  } as TextStyle,

  TabLabelFocused: {
    fontFamily: fonts.bold,
    color: colors.palette.white
  } as TextStyle

})
