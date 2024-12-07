import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const HEIGHT_SCALE  = Device.windowHeight / 780
export const WIDTH_SCALE = Device.windowWidth / 360

const aspectRatio = 360 / 583
export const styles = StyleSheet.create({
  Modal: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16
  } as ViewStyle,

  Container: {
    height: WIDTH / aspectRatio,
    borderRadius: 16
  } as ViewStyle,

  Heading: {
    fontFamily: fonts.regular,
    fontSize: 18 * Device.tableScale,
    color: colors.palette.greyF2
  } as TextStyle,

  CloseIconContainer: {
    backgroundColor: colors.palette.blueF1E,
    borderRadius: 15,
    padding: 4,
    margin: 10,
    marginRight: 0
  } as ViewStyle,

  VideoContainer: {
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: colors.palette.grey141
  },

  ButtonContainer: {
    bottom: 16,
    position: 'absolute',
    alignSelf: 'center'
  },

  PlayButton: {
    height: 62 * Device.tableScale,
    width: 62 * Device.tableScale
  },

  VideoImage: {
    width: 328 * WIDTH_SCALE,
    height: 583 * WIDTH_SCALE,
    borderRadius: 16,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center'
  },

  Video: {
    backgroundColor: colors.palette.black00
  },

  VideoLoader: {
    position: 'absolute',
    backgroundColor: colors.palette.black00,
    zIndex: 9999
  },

  CloseButton: {
    right: 12 * WIDTH_SCALE,
    top: 12 * WIDTH_SCALE,
    width: 24 * WIDTH_SCALE,
    height: 24 * WIDTH_SCALE,
    backgroundColor: colors.palette.blackH48,
    borderRadius: 100,
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 5
  },

  OkayButton: {
    width: 296 * WIDTH_SCALE,
    height: 48 * WIDTH_SCALE,
    backgroundColor: colors.palette.yellow197,
    borderRadius: 8,
    alignItems: 'center',
    zIndex: 10,
    justifyContent: 'center'
  },

  OkayText: {
    fontFamily: fonts.medium,
    fontSize: 16,
    lineHeight: 24,
    color: colors.palette.black212
  },

  VideoThumbnail: { height: '100%', width: '100%' }
})
