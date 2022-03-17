import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

const height = 70
const width = 70

const winTheButtonLottieHeight = height + 20
const winTheButtonLottieWidth = width + 20

const winnerLottieHeight = height + 90
const winnerLottieWidth = width + 90

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    left: (-width / 2) * Device.tableScale + Device.tableWidth / 2,
    top: (-height / 2) * Device.tableScale + Device.tableHeight / 2,
    width: width * Device.tableScale,
    height: height * Device.tableScale,
    justifyContent: 'center',
  } as ViewStyle,

  CloudBlob: {
    ...StyleSheet.absoluteFillObject,
  } as ViewStyle,

  Particle: {
    position: 'absolute',
    width: 10 * Device.tableScale,
    height: 10 * Device.tableScale,
    left: (-10 / 2) * Device.tableScale + Device.tableWidth / 2,
    top: (-10 / 2) * Device.tableScale + Device.tableHeight / 2,
    zIndex: Z_INDEX_BLOCKS.WINNER_PARTICLES,
  } as ImageStyle,

  WinnerImage: {
    height: 120 * Device.tableScale,
    left: -25 * Device.tableScale,
    position: 'absolute',
    top: -25 * Device.tableScale,
    width: 120 * Device.tableScale,
    zIndex: Z_INDEX_BLOCKS.WINNER_IMAGE,
  } as ImageStyle,

  WinnerImageAnim: {
    position: 'absolute',
    left: (-25 - width / 2) * Device.tableScale + Device.tableWidth / 2,
    top: (-25 - height / 2) * Device.tableScale + Device.tableHeight / 2,
    height: 120 * Device.tableScale,
    width: 120 * Device.tableScale,
    zIndex: Z_INDEX_BLOCKS.WINNER_STREAK_BOTTOM,
  } as ImageStyle,

  AmountTextContainer: {
    width: 60 * Device.tableScale,
    height: 60 * Device.tableScale,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  AmountText: {
    width: 74 * Device.tableScale,
    marginTop: -16 * Device.tableScale,
    color: colors.palette.yellowE3,
    fontFamily: fonts.medium,
    textAlign: 'center',
    fontSize: 17 * Device.tableScale,
    zIndex: 5,
  } as TextStyle,

  GlowContainer: {
    position: 'absolute',
    left: (-width / 2) * Device.tableScale + Device.tableWidth / 2,
    top: (-height / 2) * Device.tableScale + Device.tableHeight / 2,
    width: width * Device.tableScale,
    height: height * Device.tableScale,
    justifyContent: 'center',
  } as ViewStyle,

  WinnerLottieContainer: {
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.WINNER_IMAGE,
    left: (-winnerLottieWidth / 2) * Device.tableScale + Device.tableWidth / 2,
    top: (-winnerLottieHeight / 2) * Device.tableScale + Device.tableHeight / 2,
    width: winnerLottieWidth * Device.tableScale,
    height: winnerLottieHeight * Device.tableScale,
  } as ViewStyle,

  WinTheButtonLottieContainer: {
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.WINNER_LOTTIE_BUTTON,
    left: (-winTheButtonLottieWidth / 2) * Device.tableScale + Device.tableWidth / 2,
    top: (-winTheButtonLottieHeight / 2) * Device.tableScale + Device.tableHeight / 2,
    width: winTheButtonLottieWidth * Device.tableScale,
    height: winTheButtonLottieHeight * Device.tableScale,
  } as ViewStyle
})
