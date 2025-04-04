import { fonts, palette } from '@theme'
import { StyleSheet } from 'react-native'
import { Device } from '@utils'

export const WIDTH_SCALE = Device.windowWidth / 360
export const styles = StyleSheet.create({

  Lottie: {
    width: 42 * WIDTH_SCALE,
    height: 20 * WIDTH_SCALE,
    position: 'absolute',
    top: 32 * WIDTH_SCALE,
    left: -6 * WIDTH_SCALE,
    zIndex: 10
  },
  DescriptionText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: palette.greyD3D,
    marginTop: 4
  },
  DurationText: {
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.regular,
    color: palette.greyA6A
  },
  TitleText: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: palette.greyF2,
    lineHeight: 16,
    flex: 1,
    paddingRight: 10
  },
  PlayContainer: { paddingHorizontal: 12, gap: 4, paddingBottom: 8 },
  TitleContainer: { marginTop: 12, flexDirection: 'row', width: '100%', justifyContent: 'space-between' },
  Thumbnail: {
    width: WIDTH_SCALE * 328,
    height: 184 * WIDTH_SCALE,
    position: 'absolute'
  },
  Gradient: {
    width: WIDTH_SCALE * 328,
    height: 102 * WIDTH_SCALE,
    position: 'absolute',
    bottom: -2 }, // offsetting the gradient.

  ThumbnailContainer: {
    width: WIDTH_SCALE * 328,
    height: 184 * WIDTH_SCALE,
    justifyContent: 'flex-end',
    borderRadius: 12,
    overflow: 'hidden',
    borderColor: palette.black212,
    borderWidth: 1
  },
  CardContainer: { width: WIDTH_SCALE * 328, paddingVertical: 24 },

  CurrentProgress: {
    position: 'absolute',
    borderRadius: 4,
    top: 0,
    bottom: 0,
    left: 0,
    width: 0,
    backgroundColor: palette.red
  },

  TotalProgress: {
    flexDirection: 'row',
    width: '90%',
    alignSelf: 'center',
    height: 2,
    bottom: 4,
    borderRadius: 4,
    backgroundColor: palette.whiteF29,
    marginHorizontal: 16,
    position: 'absolute'
  }
})
