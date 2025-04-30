import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
const SCREEN_WIDTH = Device.screenWidth
const CARD_WIDTH = (156 / 360) * SCREEN_WIDTH
export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  CardContainer: {
    flex: 1,
    justifyContent: 'space-between',
    width: CARD_WIDTH,
    marginTop: 16,
    borderRadius: 12
  } as ViewStyle,

  VideoBGImageContainer: {
    borderRadius: 12,
    overflow: 'hidden',
    height: 88 * WIDTH_SCALE,
    width: 156 * WIDTH_SCALE,
    justifyContent: 'flex-end',
    borderWidth: 0.5,
    borderColor: colors.palette.white008
  } as ImageStyle,

  BigPlayVideoIcon: {
    marginLeft: 8,
    marginBottom: 8
  } as ImageStyle,

  VideoDetailsContainer: {
    padding: 8,
    paddingLeft: 0,
    paddingBottom: 0,
    // height: 68,
    justifyContent: 'center',
    alignItems: 'flex-start'
  } as ViewStyle,

  VideoDurationContainer: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    borderRadius: 4
  } as ViewStyle,

  VideoDuration: {
    color: colors.palette.greyA6A,
    fontSize: 10,
    fontFamily: fonts.regular
  } as TextStyle,

  VideoTitle: {
    fontSize: 11,
    color: colors.palette.greyF2,
    fontFamily: fonts.medium,
    lineHeight: 16,
    marginBottom: 5
  } as TextStyle,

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
