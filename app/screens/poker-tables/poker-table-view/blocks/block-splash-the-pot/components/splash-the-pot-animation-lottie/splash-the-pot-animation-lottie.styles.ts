import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import {
  LEADERBOARD_ICON_POSITION,
  LEADERBOARD_ICON_SIZE
} from '../../../../components/table-leaderboard-button/table-leaderboard-button.styles'
import { Z_INDEX_BLOCKS } from '../../../../poker-table-view.config'

const LOTTIE_ASPECT_RATIO = 720 / 360
export const LOTTIE_SCREEN_RATIO = Device.screenWidth / 360
export const LOTTIE_POSITION = LEADERBOARD_ICON_POSITION + LEADERBOARD_ICON_SIZE - (112 * LOTTIE_SCREEN_RATIO)

export const styles = StyleSheet.create({

  SplashLottieContainer: {
    position: 'absolute',
    height: Device.screenWidth * LOTTIE_ASPECT_RATIO,
    width: Device.screenWidth,
    top: LOTTIE_POSITION,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  SplashLottie: {
    height: '100%',
    width: '100%'
  } as ViewStyle,

  SplashLottieAmountContainer: {
    position: 'absolute',
    top: (440 * LOTTIE_SCREEN_RATIO),
    zIndex: Z_INDEX_BLOCKS.SPLASH_THE_POT + 1,
    backgroundColor: colors.palette.brown2C1,
    padding: 6,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: colors.palette.yellow85,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  SplashV2AmountContainer: {
    borderRadius: 0,
    backgroundColor: colors.palette.transparent,
    width: 190 * LOTTIE_SCREEN_RATIO,
    height: 60 * LOTTIE_SCREEN_RATIO,
    borderWidth: 0,
    padding: 0
  } as ViewStyle,

  SplashLottieAmount: {
    fontFamily: fonts.bold,
    minWidth: 120 * LOTTIE_SCREEN_RATIO,
    fontSize: 18 * LOTTIE_SCREEN_RATIO,
    color: colors.palette.yellowF7,
    borderRadius: 4,
    borderColor: colors.palette.brown74,
    borderWidth: 0.5,
    paddingHorizontal: 6,
    paddingVertical: 2,
    textAlign: 'center',
    textAlignVertical: 'center'
  } as TextStyle,

  SplashV2LottieAmount: {
    borderWidth: 0,
    fontSize: 22 * LOTTIE_SCREEN_RATIO
  } as TextStyle,

  SplashLottieAmountNormalContainer: {
    position: 'absolute',
    top: (440 * LOTTIE_SCREEN_RATIO),
    borderRadius: 100 * LOTTIE_SCREEN_RATIO,
    zIndex: Z_INDEX_BLOCKS.SPLASH_THE_POT + 1,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  SplashV2SlotsOverlay: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  } as ImageStyle,

  SplashLottieNormalAmount: {
    fontFamily: fonts.bold,
    fontSize: 18 * LOTTIE_SCREEN_RATIO,
    color: colors.palette.yellowF7,
    paddingHorizontal: 12 * LOTTIE_SCREEN_RATIO,
    paddingVertical: 2 * LOTTIE_SCREEN_RATIO,
    textShadowColor: colors.palette.black00,
    textShadowOffset: { width: 0, height: 1.5 * LOTTIE_SCREEN_RATIO },
    textShadowRadius: 0
  } as TextStyle,

  SplashLottieSlotsAmountContainer: {
    borderRadius: 4,
    borderColor: colors.palette.brown74,
    borderWidth: 0.5,
    padding: 6,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden'
  } as ViewStyle,

  SplashV2SlotsAmountContainer: {
    borderRadius: 100 * LOTTIE_SCREEN_RATIO,
    borderWidth: 0
  } as ViewStyle,

  AnimatedSplashBBText: {
    color: colors.palette.brown9A,
    fontSize: 14 * LOTTIE_SCREEN_RATIO,
    fontFamily: fonts.bold
  } as TextStyle

})
