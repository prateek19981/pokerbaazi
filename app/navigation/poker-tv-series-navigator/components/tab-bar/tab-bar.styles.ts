import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts, palette } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'
export const TAB_BAR_TABS_HEIGHT = 42

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    height: TAB_BAR_TABS_HEIGHT,
    width: Device.screenWidth,
    backgroundColor: palette.black0F,
    borderColor: palette.white1A,
    borderBottomWidth: 1,
    top: 0,
    position: 'absolute'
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
