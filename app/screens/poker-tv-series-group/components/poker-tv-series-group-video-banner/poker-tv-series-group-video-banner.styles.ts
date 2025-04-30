import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { palette } from '@theme'

export const SCREEN_WIDTH = Device.windowWidth
const BANNER_WIDTH_REFERENCE = 360
const BANNER_HEIGHT_REFERENCE = 279
const BANNER_HEIGHT_RATIO = BANNER_HEIGHT_REFERENCE / BANNER_WIDTH_REFERENCE

export const styles = StyleSheet.create({
  SectionContainer: {
    width: SCREEN_WIDTH,
    marginBottom: 24
  } as ViewStyle,

  PlayerContainer: {
    width: SCREEN_WIDTH,
    height: SCREEN_WIDTH * BANNER_HEIGHT_RATIO,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    overflow: 'hidden'
  } as ViewStyle,

  MuteButtonContainer: {
    position: 'absolute',
    bottom: 16,
    right: 64,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: palette.blackH24,
    borderRadius: 32,
    width: 32,
    height: 32
  } as ViewStyle,

  ZoomButtonContainer: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: palette.blackH24,
    borderRadius: 32,
    width: 32,
    height: 32
  } as ViewStyle,

  PlayButtonContainer: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    height: 40,
    width: 40
  } as ViewStyle,

  BackArrow: {
    transform: [{ rotate: '180deg' }]
  } as ImageStyle,

  BackArrowContainer: {
    zIndex: 1,
    top: 50,
    left: 16,
    position: 'absolute'
  } as ViewStyle,

  FullScreenBackgroundOverlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 100,
    height: Device.screenHeight,
    width: Device.screenWidth
  } as ViewStyle,

  BlackBackgroundScreen: {
    flex: 1,
    backgroundColor: palette.black00
  } as ViewStyle
})
