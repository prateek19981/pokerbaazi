import { HEADER_HEIGHT } from '@components'
import { createStyleSheet } from '@theme'
import { Device } from '@utils'
import { ImageStyle, ViewStyle } from 'react-native'

const BOTTOM_HEIGHT = 64
const THUMBNAIL_WIDTH = Device.screenWidth
const THUMBNAIL_HEIGHT = Device.screenHeight - HEADER_HEIGHT - BOTTOM_HEIGHT

export const makeStyles = createStyleSheet((colors) => ({
  VideoContainer: {
    marginBottom: BOTTOM_HEIGHT,
    marginTop: HEADER_HEIGHT,
    height: THUMBNAIL_HEIGHT,
    width: THUMBNAIL_WIDTH,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24
  } as ViewStyle,

  VideoContainerFull: {
    marginBottom: 0,
    marginTop: 0
  },

  VideoImage: {
    width: THUMBNAIL_WIDTH,
    height: THUMBNAIL_HEIGHT,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center'
  } as ImageStyle,

  VideoImageFull: {
    width: THUMBNAIL_WIDTH,
    height: Device.screenHeight
  } as ImageStyle,

  Video: {
    backgroundColor: colors.palette.black00
  } as ViewStyle,

  VideoLoader: {
    position: 'absolute',
    backgroundColor: colors.palette.black00,
    zIndex: 9999
  } as ViewStyle
}))
