import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

const THUMBNAIL_WIDTH = Device.screenWidth - 80
const THUMBNAIL_HEIGHT = (THUMBNAIL_WIDTH * 720) / 1280
export const styles = StyleSheet.create({
  Container: {
    // backgroundColor: 'red',
  },

  ButtonContainer: {
    position: 'absolute',
    top: THUMBNAIL_HEIGHT / 3.4,
    zIndex: 6,
    padding: 10,
  },

  PlayButton: {
    height: 52,
    width: 52,
  },

  VideoImage: {
    width: THUMBNAIL_WIDTH,
    height: THUMBNAIL_HEIGHT,
    borderRadius: 16,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },

  overlay: {
    position: 'absolute',
    width: THUMBNAIL_WIDTH,
    height: THUMBNAIL_HEIGHT,
    borderRadius: 16,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.black35,
    zIndex: 5
  },

  Video: {
    backgroundColor: colors.palette.black00,
  },

  Title: {
    marginTop: 16,
    color: colors.palette.greyE2,
    fontSize: 15,
    fontFamily: fonts.bold,
  },

  Duration: {
    color: colors.palette.greyEAE,
    fontSize: 11,
    fontFamily: fonts.regular,
  },
})
