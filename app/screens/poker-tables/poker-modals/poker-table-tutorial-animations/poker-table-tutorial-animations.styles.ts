import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { PLAYER_WIDTH } from '../../poker-table-view/blocks/block-player/block-player.styles'

const barHeight = Math.ceil(12 * Device.tableScale)
const textHeight = Math.ceil(15 * Device.tableScale)
const LOTTIE_PADDING = 20 * Device.tableScale
const containerHeight = barHeight + textHeight

export const HAND_POINTER_STYLE = {
  handStrength: {
    style: {
      top: Device.tableHeight + Device.tableShift - containerHeight - (25 * Device.tableScale),
      left: Device.screenWidth / 2 + PLAYER_WIDTH / 2 - 20 * Device.tableScale
    },
    event: 'table-toggle-hand-strength-meter',
    params: { }
  },
  tapToCelebrate: {
    style: {
      top: Device.tableHeight + Device.tableShift - containerHeight - (60 * Device.tableScale),
      left: Device.screenWidth / 2 - PLAYER_WIDTH / 1.3
    },
    event: 'table-open-player-details',
    params: { seatId: 0 }
  },
  opponentDetails: {
    style: {
      top: Device.tableHeight / 1.5 + Device.tableShift - containerHeight - (45 * Device.tableScale),
      left: Device.screenWidth - 1.5 * PLAYER_WIDTH
    },
    event: 'table-open-player-details',
    params: { seatId: 4 }
  },
  showSmily: {
    style: {
      display: 'none'
    },
    event: '',
    params: {},
  },
  throwObject: {
    style: {
      top: Device.screenHeight / 2,
      left: 7 * Device.tableScale
    },
    event: '',
    params: {},
    cb: 'table-tutorial-throw-object',
    cbParams: { objectId: 103 }
  }
}

export const styles = StyleSheet.create({
  TableSoundButton: {
    height: 42 * Device.tableScale,
    width: 42 * Device.tableScale,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: Device.tableShift + 6 * Device.tableScale,
    left: 15 * Device.tableScale,
    zIndex: 20,
    padding: 15 * Device.tableScale,
  } as ViewStyle,

  SoundButton: {
    height: 42 * Device.tableScale,
    width: 42 * Device.tableScale,
    zIndex: 2,
  },

  ArrowLottiesContainer: {
    position: 'absolute',
    width: Device.screenWidth,
    height: Device.screenHeight,
    top: Device.tableShift - 40 * Device.tableScale,
  } as ViewStyle,

  CardPreviewContainer: {
    display: 'none',
    position: 'absolute',
    width: Device.screenWidth,
    height: Device.screenHeight,
  },

  CardPreview: {
    position: 'absolute',
    top: 5,
    right: 0,
    height: Device.screenHeight,
    width: Device.screenWidth,
  },

  Arrow1Container: {
    position: 'absolute',
    top: 5 * Device.tableScale,
    left: Device.isIOS ? -7 * Device.tableScale : -2 * Device.tableScale,
    height: Device.screenWidth / 2,
    width: Device.screenWidth,
    transform: [{ rotate: '-63deg' }],
  } as ViewStyle,

  Arrow1: {
    position: 'absolute',
    top: 5 * Device.tableScale,
    left: Device.isIOS ? -7 * Device.tableScale : -2 * Device.tableScale,
    height: Device.screenWidth / 2,
    width: Device.screenWidth,
    transform: [{ rotate: '-63deg' }],
  },

  Arrow2: {
    position: 'absolute',
    top: Device.isIOS ? Device.tableHeight / 8 : Device.tableHeight / 5.5,
    right: Device.tableScale,
    height: Device.screenHeight / 6,
    width: Device.screenWidth / 4,
  },

  Arrow3: {
    position: 'absolute',
    top: Device.isIOS ? Device.tableHeight / 4.05 : Device.tableHeight / 2.65,
    left: Device.isIOS ? 45 * Device.tableScale : 65 * Device.tableScale,
    height: Device.screenWidth / 2.8,
    width: Device.screenWidth - 10,
    transform: [{ rotate: '2deg' }],
  },

  Arrow4: {
    position: 'absolute',
    top: Device.isIOS ? Device.tableHeight / 3.9 : Device.tableHeight / 2.56,
    left: Device.isIOS ? -32 * Device.tableScale : -45 * Device.tableScale,
    height: Device.screenWidth / 2.8,
    width: Device.screenWidth - 10,
    transform: [{ rotate: '-1deg' }],
  },

  Arrow5: {
    position: 'absolute',
    top: Device.isIOS ? 65 * Device.tableScale : 90 * Device.tableScale,
    left: Device.isIOS ? -5 * Device.tableScale : -10 * Device.tableScale,
    height: Device.screenWidth / (Device.isIOS ? 3 : 2.3),
    width: Device.screenWidth / 2.6,
  },

  PlaceholderContainer: {
    flexDirection: 'row',
    position: 'absolute',
    top: Device.tableHeight / 2.05 + Device.tableShift,
    left: Device.screenWidth / 5 + 18 * Device.tableScale,
  },

  FlopPlaceholderImg: {
    display: 'none',
    /** Single card width is 45 * Device.tableScale and for showing flop we need to cover 3 cards */
    width: 2.2 * 45 * Device.tableScale,
    height: 42 * Device.tableScale,
    alignItems: 'center',
  },

  TurnPlaceholderImg: {
    /** Single card width is 45 * Device.tableScale and for showing turn we need to cover only single card */
    display: 'none',
    width: 45 * Device.tableScale,
    height: 42 * Device.tableScale,
    alignItems: 'center',
    left: 22.5 * Device.tableScale,
  },

  RiverPlaceholderImg: {
    /** Single card width is 45 * Device.tableScale and for showing river we need to cover only single card */
    display: 'none',
    width: 45 * Device.tableScale,
    height: 42 * Device.tableScale,
    alignItems: 'center',
    left: 22.5 * Device.tableScale,
  },

  LottieContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 20,
    paddingLeft: (Device.isAndroid ? 1.2 : 2) * LOTTIE_PADDING,
  },

  Wrapper: {
    position: 'absolute',
    width: 70 * Device.tableScale,
    height: 70 * Device.tableScale,
    zIndex: 20,
  },

  PulseLottie: {
    top: (Device.isAndroid ? 8 : 9.5) * Device.tableScale,
    height: (Device.isAndroid ? 60 : 30) * Device.tableScale,
    marginBottom: LOTTIE_PADDING,
  },

  PointerLottie: {
    position: 'absolute',
    top: 0,
    width: 135 * Device.tableScale,
    height: 135 * Device.tableScale,
    transform: [{ rotate: '-15deg' }],
  },

  PointerLottieContainer: {
    display: 'none',
  },
})
