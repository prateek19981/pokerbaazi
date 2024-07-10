import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'

const THUMBNAIL_WIDTH = Device.screenWidth
const THUMBNAIL_HEIGHT = (THUMBNAIL_WIDTH * 9) / 16

export const styles = StyleSheet.create({
  VideoContainer: {
    height: THUMBNAIL_HEIGHT,
    width: THUMBNAIL_WIDTH,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  } as ViewStyle,

  VideoImage: {
    width: THUMBNAIL_WIDTH,
    height: THUMBNAIL_HEIGHT,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  } as ImageStyle,

  Video: {
    backgroundColor: colors.palette.black00,
  } as ViewStyle,

  VideoLoader: {
    position: 'absolute',
    backgroundColor: colors.palette.black00,
    zIndex: 9999
  } as ViewStyle,

  ButtonContainer: {
    position: 'absolute',
    top: THUMBNAIL_HEIGHT / 3.7,
    zIndex: 6,
    padding: 10,
  },

  PlayButton: {
    height: 62 * Device.tableScale,
    width: 62 * Device.tableScale,
  },

  Overlay: {
    position: 'absolute',
    width: THUMBNAIL_WIDTH,
    height: THUMBNAIL_HEIGHT,
    borderRadius: 16,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.black15,
    zIndex: 5,
  },
})
