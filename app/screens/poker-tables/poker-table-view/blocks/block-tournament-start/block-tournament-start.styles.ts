import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

const CONTAINER_WIDTH = Device.tableWidth * 0.7
export const GRADIENT_COLOR = [colors.palette.white, colors.palette.yellow1AA, colors.palette.yellow70, colors.palette.orangeBE8]

export const styles = StyleSheet.create({
  TournamentStartsContainer: {
    position: 'absolute',
    alignSelf: 'center',
    width: CONTAINER_WIDTH,
    height: 36 * Device.tableScale,
    alignItems: 'center',
    justifyContent: 'center',
    top: 220 * Device.tableScale,
    zIndex: -1
  } as ViewStyle,

  TournamentStartsContainerGradient: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    width: CONTAINER_WIDTH,
    height: '100%'
  } as ViewStyle,

  TournamentStartsImage: {
    width: '100%',
    height: 16 * Device.tableScale
  } as ImageStyle,

  LottieStyle: {
    position: 'absolute',
    width: CONTAINER_WIDTH,
    height: 280 * Device.tableScale,
    zIndex: 1,
    top: 50 * Device.tableScale
  } as ViewStyle,

  DigitContainer: {
    position: 'absolute',
    alignSelf: 'center',
    top: 280 * Device.tableScale,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    zIndex: 1,
    shadowColor: colors.palette.black00,
    shadowOffset: {
      width: 0,
      height: 20
    },
    shadowOpacity: 0.58,
    shadowRadius: 20
  } as ViewStyle,

  NumberGradient: {
    fontSize: 56,
    fontFamily: fonts.bold,
    zIndex: 1
  } as TextStyle,

  NumberGradientBorder: {
    fontSize: 56,
    fontFamily: fonts.bold,
    color: colors.palette.orange8D6,
    position: 'absolute',
    zIndex: -1,
    transform: [{ scale: 1.1 }]
  } as TextStyle
})
