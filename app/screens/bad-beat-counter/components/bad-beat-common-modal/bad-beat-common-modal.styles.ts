import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const THUMBNAIL_WIDTH = Device.screenWidth - 80
const THUMBNAIL_HEIGHT = (THUMBNAIL_WIDTH * 720) / 1280

export const styles = StyleSheet.create({
  Modal: {
    justifyContent: 'center',
    paddingHorizontal: 20,
  } as ViewStyle,

  Container: {
    backgroundColor: colors.palette.blueF31,
    borderRadius: 10,
    padding: 20,
    paddingTop: 16,
    paddingBottom: 24,
    borderWidth: 1,
    borderColor: colors.palette.blueC58,
  } as ViewStyle,

  Heading: {
    fontFamily: fonts.regular,
    fontSize: 18 * Device.tableScale,
    color: colors.palette.greyF2,
  } as TextStyle,

  CloseIconContainer: {
    backgroundColor: colors.palette.blueF1E,
    borderRadius: 15,
    padding: 4,
    margin: 10,
    marginRight: 0,
  } as ViewStyle,

  VideoContainer: {
    marginVertical: 10,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: colors.palette.grey141
  },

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

  VideoImage: {
    width: THUMBNAIL_WIDTH,
    height: THUMBNAIL_HEIGHT,
    borderRadius: 16,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },

  Video: {
    backgroundColor: colors.palette.black00,
  },

  VideoLoader: {
    position: 'absolute',
    backgroundColor: colors.palette.black00,
    zIndex: 9999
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

  GuidelineContainer: {
    flexDirection: 'row',
    marginTop: 18,
    marginBottom: 5
  },

  Guideline: {
    flex: 1,
    fontSize: 15 * Device.tableScale,
    fontFamily: fonts.regular,
    color: colors.palette.grayBE,
    flexWrap: 'wrap'
  },

  ListingBullets: {
    height: 15 * Device.tableScale,
    width: 15 * Device.tableScale,
    marginTop: 3,
    marginRight: 10
  },

  OkayButton: {
    backgroundColor: colors.palette.white12,
    paddingHorizontal: 40,
    paddingVertical: 6,
    marginTop: 32,
    borderRadius: 8,
    alignSelf: 'center',
  },

  OkayText: {
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.palette.greyE9E,
    lineHeight: 24,
  }
})
