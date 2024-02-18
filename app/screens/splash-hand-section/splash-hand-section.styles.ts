import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { Device } from '@utils'
import { TAB_BAR_DEFAULT_HEIGHT } from '@navigation'
import { fonts } from '@theme'

export const FILTERS_CONTAINER_HEIGHT = 48
export const TAB_BAR_SPLASH_HAND_HEIGHT = 44
export const TAB_BAR_SPLASH_HAND_WIDTH = 360
export const LABEL_FONT_WEIGHT_FOCUSSED = "500"
export const LABEL_FONT_WEIGHT_UNFOCUSSED = "400"

export const makeStyles = (colors: any) => StyleSheet.create({
  Container: {
    flex: 1,
    height: '100%'
  } as ViewStyle,

  TabBarInitialLayout: {
    width: Device.screenWidth,
    height: TAB_BAR_SPLASH_HAND_HEIGHT,
  },

  TabBarSceneContainer: {
    backgroundColor: colors.screenBackgroundColorHigh
  },

  TabBarItem: {
    paddingHorizontal: 1,
    paddingVertical: 0,
    flexShrink: 0,
    width: Device.screenWidth / 3
  } as ViewStyle,

  LabelStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    fontSize: 14,
    fontFamily: fonts.regular,
    fontStyle: 'normal',
    lineHeight: 16,
    letterSpacing: 0.056,
  } as TextStyle,

  ListContainer: {
    flex: 1
  } as ViewStyle,

  FiltersContainer: {
    overflow: 'hidden',
    position: 'absolute',
    zIndex: 1,
    height: FILTERS_CONTAINER_HEIGHT,
    top: TAB_BAR_DEFAULT_HEIGHT,
  } as ViewStyle,

  FiltersAnimatedContainer: {
    backgroundColor: colors.screenBackgroundColorHigh,
    width: Device.screenWidth,
    zIndex: 1
  } as ViewStyle,

})
