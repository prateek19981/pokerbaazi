import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts, palette } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const TABBAR_HEIGHT = 32
export const TABBAR_WIDTH = 206
export const LEFT_ALINGNMENT = (Device.windowWidth - TABBAR_WIDTH) / 2
export const TABBAR_BACKGROUND_COLOR = palette.blackA3

export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    flexDirection: 'row',
    justifyContent: 'space-between',
    left: LEFT_ALINGNMENT,
    height: TABBAR_HEIGHT,
    width: TABBAR_WIDTH,
    borderRadius: TABBAR_HEIGHT / 2,
    top: Device.statusBarHeight,
    borderWidth: 1,
    borderColor: palette.whiteF29
  } as ViewStyle,

  TabBarButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: colors.palette.transparent,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  TabIcon: {
    width: 16,
    height: 16
  },

  TabUnfocusedStyle: {
    opacity: 0.5
  },

  TabLabel: {
    marginLeft: 4,
    fontFamily: fonts.medium,
    fontSize: 14,
    textTransform: 'none',
    color: colors.palette.grey909
  } as TextStyle,

  TabLabelFocused: {
    color: colors.palette.white
  } as TextStyle,

  BlurContainer: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: TABBAR_HEIGHT / 2,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: palette.black00
  } as ViewStyle,

  BackgroundBlurAndroid: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: palette.grey313
  } as ViewStyle,

  BlackBackgroundLayer: {
    position: 'absolute',
    width: TABBAR_WIDTH,
    left: -TABBAR_WIDTH,
    top: 0,
    bottom: 0,
    backgroundColor: TABBAR_BACKGROUND_COLOR
  } as ViewStyle,

  SearchContainer: {
    position: 'absolute',
    right: 16 - (Device.windowWidth - TABBAR_WIDTH) / 2,
    height: 30,
    width: 30,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle

})
