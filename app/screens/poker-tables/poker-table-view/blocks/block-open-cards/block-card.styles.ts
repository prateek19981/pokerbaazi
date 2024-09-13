import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const BEZEL_WIDTH = 1.5

const CARD_ASPECT_RATIO = 58 / 86

const CARD_SMALL_HEIGHT = 35 * Device.tableScale
const CARD_SMALLER_HEIGHT = 42 * Device.tableScale
const CARD_DEFAULT_HEIGHT = 49 * Device.tableScale
const CARD_MEDIUM_HEIGHT = Math.ceil(55 * Device.tableScale)
const CARD_LARGER_HEIGHT = 63 * Device.tableScale
const CARD_LARGE_HEIGHT = 70 * Device.tableScale

export const styles = StyleSheet.create({

  BlockOpenCardsContainer: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0
  },

  FirstBoardWinTypeContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  BorderStyle: {
    position: 'absolute',
    height: 1.15 * Device.tableScale,
    width: '30%',
    borderRadius: 100,
    backgroundColor: colors.palette.orangeDarker
  } as ViewStyle,

  TopBorder: {
    top: 0,
    left: 0
  } as ViewStyle,

  BottomBorder: {
    position: 'absolute',
    bottom: 0,
    right: 0
  } as ViewStyle,

  GradientWinTypeContainer: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  } as ImageStyle,

  WinTypeBackground: {
    position: 'absolute'
  } as ViewStyle,

  WinTypeText: {
    color: colors.palette.orange,
    fontFamily: fonts.bold,
    textTransform: 'uppercase',
    fontSize: 11 * Device.tableScale
  } as TextStyle,

  Container: {
    position: 'absolute'
  },

  ContainerLarge: {
    width: CARD_LARGE_HEIGHT * CARD_ASPECT_RATIO,
    height: CARD_LARGE_HEIGHT,
    borderRadius: 5.0 * Device.tableScale,
    margin: 2.5 * Device.tableScale
  },

  ContainerLarger: {
    width: CARD_LARGER_HEIGHT * CARD_ASPECT_RATIO,
    height: CARD_LARGER_HEIGHT,
    borderRadius: 4.5 * Device.tableScale,
    margin: 2.25 * Device.tableScale
  },

  ContainerMedium: {
    width: Math.ceil(CARD_MEDIUM_HEIGHT * CARD_ASPECT_RATIO),
    height: CARD_MEDIUM_HEIGHT,
    borderRadius: 4 * Device.tableScale,
    margin: 1.75 * Device.tableScale
  },

  ContainerDefault: {
    width: CARD_DEFAULT_HEIGHT * CARD_ASPECT_RATIO,
    height: CARD_DEFAULT_HEIGHT,
    borderRadius: 3.5 * Device.tableScale,
    margin: 1.75 * Device.tableScale
  },

  ContainerSmaller: {
    width: CARD_SMALLER_HEIGHT * CARD_ASPECT_RATIO,
    height: CARD_SMALLER_HEIGHT,
    borderRadius: 3.0 * Device.tableScale,
    margin: 1.5 * Device.tableScale
  },

  ContainerSmall: {
    width: CARD_SMALL_HEIGHT * CARD_ASPECT_RATIO,
    height: CARD_SMALL_HEIGHT,
    borderRadius: 2.5 * Device.tableScale,
    margin: 1.25 * Device.tableScale
  },

  CardSide: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    // Used in flip animation
    backfaceVisibility: 'hidden'
  },

  Shade: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    borderColor: colors.palette.black00,
    backgroundColor: colors.palette.black00
  },

  CardDim: {
    position: 'absolute',
    backgroundColor: colors.palette.black50
  } as ViewStyle,

  Bezel: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    borderWidth: BEZEL_WIDTH * Device.tableScale,
    borderColor: colors.palette.orange20,
    backgroundColor: colors.transparent
  },

  Backer: {
    width: '100%',
    height: '100%',
    overflow: 'hidden'
  },

  Highlight: {
    position: 'absolute',
    bottom: -2,
    left: -2
  }
})
