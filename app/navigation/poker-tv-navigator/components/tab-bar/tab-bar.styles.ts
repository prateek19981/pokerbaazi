import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'
import { HEADER_HEIGHT } from '@components'

export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    flexDirection: 'row',
    height: HEADER_HEIGHT,
    paddingTop: Device.statusBarHeight,
    backgroundColor: colors.palette.transparent,
    flex: 1,
    width: Device.screenWidth,
    alignItems: 'center'
  } as ViewStyle,

  TabBarButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: colors.palette.transparent,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  TabBarButtonFocused: {
    borderBottomWidth: 2,
    borderColor: colors.palette.white,
  } as ViewStyle,

  TabIcon: {
    width: 22,
    height: 22,
  },

  TabUnfocusedStyle: {
    opacity: 0.5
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
