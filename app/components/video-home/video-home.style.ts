import { StyleSheet, ViewStyle } from 'react-native'
import { Logger } from '@baazi-games/rn-services-logger/index'

export const BORDER_RADIUS = 16
export const VIDEO_ASPECT_RATIO = (4096 / 2160)
export const VIDEO_WIDTH = 200
export const VIDEO_HEIGHT = Math.round(VIDEO_WIDTH * VIDEO_ASPECT_RATIO)
// Logger.info('video ratios', {
//   aspectRatio: VIDEO_ASPECT_RATIO,
//   width: VIDEO_WIDTH,
//   height: VIDEO_HEIGHT
// })

export const makeStyles = (colors: any) => StyleSheet.create({
  VideoContainer: {
    position: 'absolute',
    bottom: 90,
    right: 10,
    width: VIDEO_WIDTH,
    height: VIDEO_HEIGHT,
    borderRadius: BORDER_RADIUS,
    backgroundColor: colors.palette.black00,
    justifyContent: 'center',
  } as ViewStyle,

  VideoStyle: {
    position: 'absolute',
    backgroundColor: colors.palette.transparent,
    borderRadius: BORDER_RADIUS,
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },

  LoaderContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center'
  } as ViewStyle,

  PlayStyle: {
    position: 'absolute',
    top: 16,
    left: 16,
  } as ViewStyle,

  SoundStyle: {
    position: 'absolute',
    top: 12,
    right: 12,
  } as ViewStyle
})
