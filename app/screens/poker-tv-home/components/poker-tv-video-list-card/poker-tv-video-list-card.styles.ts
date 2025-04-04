import { fonts, palette } from '@theme'
import { StyleSheet } from 'react-native'
import { Device } from '@utils'

export const WIDTH_SCALE = Device.windowWidth / 360
export const styles = StyleSheet.create({
  Lottie: {
    width: 42 * WIDTH_SCALE,
    height: 20 * WIDTH_SCALE,
    position: 'absolute',
    top: 28 * WIDTH_SCALE,
    left: -6 * WIDTH_SCALE,
    zIndex: 10
  },
  DescriptionText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: palette.greyD3D,
    marginTop: 12
  },
  DurationText: {
    marginTop: 4,
    fontSize: 10,
    fontFamily: fonts.regular,
    color: palette.greyA6A
  },
  TitleText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: palette.greyF2
  },
  PlayContainer: { paddingHorizontal: 8, paddingBottom: 8 },
  TitleContainer: { flex: 1, paddingVertical: 8, marginLeft: 16 },
  Thumbnail: { width: '100%', height: '100%', position: 'absolute' },
  ThumbnailContainer: {
    width: WIDTH_SCALE * 128,
    height: 72 * WIDTH_SCALE,
    justifyContent: 'flex-end',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 0.5,
    borderColor: palette.white14
  },
  ThumbnailTitleContainer: { flexDirection: 'row' },
  CardContainer: { width: WIDTH_SCALE * 332, paddingVertical: 24 },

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
    width: '88%',
    alignSelf: 'center',
    height: 4,
    bottom: 4,
    borderRadius: 4,
    backgroundColor: palette.whiteF29,
    marginHorizontal: 16,
    position: 'absolute'
  }
})
