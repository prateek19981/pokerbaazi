import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({

  ContentContainer: {
    marginTop: 16,
    marginHorizontal: 16,
    borderRadius: 12
  } as ViewStyle,

  CardContainer: {
    flexDirection: 'row',
    height: 72 * WIDTH_SCALE
  } as ViewStyle,

  VideoBGImageContainer: {
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 0.5,
    borderColor: colors.palette.white008,
    width: 128 * WIDTH_SCALE
  } as ImageStyle,

  CardTimingDetails: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginHorizontal: 8,
    paddingBottom: 8
  } as ViewStyle,

  BigPlayVideoIcon: {
    width: 24,
    height: 24
  } as ImageStyle,

  VideoDurationContainer: {
    justifyContent: 'center',
    height: 16,
    borderRadius: 4
  } as ViewStyle,

  VideoDuration: {
    color: colors.palette.greyA6A,
    fontSize: 10,
    fontFamily: fonts.regular,
    lineHeight: 12
  } as TextStyle,

  VideoDetailsContainer: {
    flex: 1,
    marginTop: 4,
    marginHorizontal: 16
  } as ViewStyle,

  VideoTitle: {
    fontSize: 12,
    fontFamily: fonts.medium,
    lineHeight: 20,
    color: colors.palette.greyF2
  } as TextStyle,

  VideoButtonText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.palette.white
  } as TextStyle,

  SmallPlayVideoIcon: {
    width: 16,
    height: 16
  } as ImageStyle,
  CurrentProgress: {
    position: 'absolute',
    borderRadius: 4,
    top: 0,
    bottom: 0,
    left: 0,
    width: 0,
    backgroundColor: colors.palette.red
  } as ViewStyle,

  TotalProgress: {
    flexDirection: 'row',
    flex: 1,
    position: 'absolute',
    bottom: 0,
    zIndex: 10,
    width: '90%',
    height: 4,
    borderRadius: 4,
    backgroundColor: colors.palette.grey646,
    marginHorizontal: 8,
    marginBottom: 4
  } as ViewStyle,
  Lottie: {
    width: 42 * WIDTH_SCALE,
    height: 20 * WIDTH_SCALE,
    position: 'absolute',
    top: 6 * WIDTH_SCALE,
    left: -6 * WIDTH_SCALE,
    zIndex: 10
  } as ImageStyle
})
