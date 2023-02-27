import { Device } from '@utils'
import { colors, fonts } from '@theme'
import { StyleSheet, ViewStyle } from 'react-native'

export const TAB_WIDTH = Device.screenWidth / 1.2
export const TAB_HEIGHT = 42 * Device.tableScale
export const GLOWING_TAB_HEIGHT = 35 * Device.tableScale
export const EXTRA_TAB_WIDTH = 20 * Device.tableScale
const TAB_BORDER_RADIUS = 25
const TAB_BORDER_WIDTH = 2.5
const TAB_BORDER_COLOR = colors.palette.yellowE31

export const styles = StyleSheet.create({
  Container: {
    width: Device.screenWidth,
    alignItems: 'center',
  } as ViewStyle,

  TabsContainer: {
    width: TAB_WIDTH,
    borderRadius: TAB_BORDER_RADIUS,
    borderWidth: TAB_BORDER_WIDTH,
    borderColor: TAB_BORDER_COLOR,
    flexDirection: 'row',
    justifyContent: 'center',
  },

  Tab: {
    flex: 1,
    height: TAB_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1
  },

  TabTitleContainer: {
    justifyContent: 'center',
  },

  TabTitle: {
    fontSize: 18,
    fontFamily: fonts.bold,
    textAlign: 'center',
  },

  SlidingContainer: {
    position: 'absolute',
    left: -2,
    top: -2,
    borderRadius: TAB_BORDER_RADIUS,
    borderWidth: TAB_BORDER_WIDTH,
    borderColor: TAB_BORDER_COLOR,
    width: TAB_WIDTH / 2,
    height: TAB_HEIGHT + 4,
  },

  GlowingTab: {
    position: 'absolute',
    left: 0,
  },

  GlowingTabImage: {
    width: TAB_WIDTH / 2 + EXTRA_TAB_WIDTH,
    height: GLOWING_TAB_HEIGHT,
  },
})
