import { StyleSheet } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

const MAX_BUTTON_WIDTH = 320
export const BUTTON_WIDTH = (Device.screenWidth - 32) < MAX_BUTTON_WIDTH
  ? (Device.screenWidth - 32)
  : MAX_BUTTON_WIDTH
export const BUTTON_HEIGHT = 80
export const BUTTON_PADDING = 10
export const SWIPEABLE_DIMENSIONS = BUTTON_HEIGHT - 2 * BUTTON_PADDING
export const H_WAVE_RANGE = SWIPEABLE_DIMENSIONS + 2 * BUTTON_PADDING
export const H_SWIPE_RANGE = BUTTON_WIDTH - 2 * BUTTON_PADDING - SWIPEABLE_DIMENSIONS

export const GRADIENT_COLORS = [colors.palette.white03, colors.palette.white06]
export const INTERPOLATE_RANGES = {
  positionXInput: [0, H_SWIPE_RANGE],
  textOpacityOutput: [1, 0],
  textPositionOutput: [0, BUTTON_WIDTH / 3 - SWIPEABLE_DIMENSIONS],
  thumbBGInput: [0, BUTTON_WIDTH - SWIPEABLE_DIMENSIONS - BUTTON_PADDING],
  thumbBGOutput: [colors.palette.white, colors.palette.green04],
  gradientOpacityOutput: [0, 1]
}

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
// Swipe
  SlideToUnlockContainer: {
    position: 'absolute',
    bottom: (Device.insetBottom || 10) + 40,
    height: BUTTON_HEIGHT,
    width: BUTTON_WIDTH,
    backgroundColor: colors.palette.blackT30,
    borderRadius: BUTTON_HEIGHT,
    padding: BUTTON_PADDING,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  ColorWave: {
    position: 'absolute',
    left: 0,
    height: BUTTON_HEIGHT,
    borderRadius: BUTTON_HEIGHT,
  },

  SlideToUnlockThumb: {
    position: 'absolute',
    left: BUTTON_PADDING,
    height: SWIPEABLE_DIMENSIONS,
    width: SWIPEABLE_DIMENSIONS,
    borderRadius: SWIPEABLE_DIMENSIONS,
    zIndex: 3,
  },

  ThumbImage: {
    position: 'absolute',
    left: BUTTON_PADDING,
    height: SWIPEABLE_DIMENSIONS,
    width: SWIPEABLE_DIMENSIONS,
    zIndex: 3,
  },

  SlideToUnlockText: {
    alignSelf: 'center',
    fontSize: 16,
    fontFamily: fonts.medium,
    zIndex: 2,
    color: colors.palette.white,
    marginLeft: SWIPEABLE_DIMENSIONS,
  },
})
