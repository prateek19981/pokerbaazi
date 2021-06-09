import { ImageBackground, ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

const seatAvatarSize = 60
const spinnerImageSize = 120
const EDGING_SIZE_RADIUS = 63.25

export const styles = StyleSheet.create({
  SpinnerContainer: {
    zIndex: Z_INDEX_BLOCKS.TIMING_SPINNER,
    alignItems: 'center',
    width: (seatAvatarSize - 7) * Device.tableScale,
    height: (seatAvatarSize - 7) * Device.tableScale,
    justifyContent: 'center',
    left: (-(seatAvatarSize - 7) / 2) * Device.tableScale + Device.tableWidth / 2,
    top: (-(seatAvatarSize - 7) / 2) * Device.tableScale + Device.tableHeight / 2,
    backgroundColor: colors.palette.black50,
    borderRadius: (seatAvatarSize * Device.tableScale) / 2,
    display: 'none'
  } as ViewStyle,

  Progress: {
    width: spinnerImageSize * Device.tableScale,
    height: spinnerImageSize * Device.tableScale,
    left: (-spinnerImageSize / 2) * Device.tableScale + Device.tableWidth / 2,
    top: (-spinnerImageSize / 2) * Device.tableScale + Device.tableHeight / 2,
    zIndex: Z_INDEX_BLOCKS.TIMING_PROGRESS,
    display: 'none'
  } as ViewStyle,

  ProgressImage: {
    width: spinnerImageSize * Device.tableScale,
    height: spinnerImageSize * Device.tableScale,
  } as ImageStyle,

  TimerContainer: {
    flexDirection: 'row',
    width: 40 * Device.tableScale,
    height: 31 * Device.tableScale,
    overflow: 'hidden',
    borderRadius: (seatAvatarSize * Device.tableScale) / 2,
    position: 'absolute',
    left: -13 * Device.tableScale + Device.tableWidth / 2,
    top: -15 * Device.tableScale + Device.tableHeight / 2,
    zIndex: 1.4,
  },
  TimerNumber: {
    height: 30,
    width: 13,
    justifyContent: 'center',
  },
  TimerText: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 25,
    fontWeight: 'normal',
    position: 'absolute',
    zIndex: 1.4,
    width: '100%',
    textAlign: 'center'
  } as TextStyle,

  GlowImageContainer: {
    width: seatAvatarSize * Device.tableScale,
    height: seatAvatarSize * Device.tableScale,
    left: (-seatAvatarSize / 2) * Device.tableScale + Device.tableWidth / 2,
    top: (-seatAvatarSize / 2) * Device.tableScale + Device.tableHeight / 2,
    display: 'none'
  },
  GlowImage: {
    height: 120 * Device.tableScale,
    left: -30 * Device.tableScale,
    position: 'absolute',
    top: -30 * Device.tableScale,
    width: 120 * Device.tableScale,
    zIndex: 1.3,
  } as ImageStyle,

  Edging: {
    position: 'absolute',
    width: EDGING_SIZE_RADIUS * Device.tableScale,
    height: EDGING_SIZE_RADIUS * Device.tableScale,
    left: -(EDGING_SIZE_RADIUS / 2) * Device.tableScale + Device.tableWidth / 2,
    top: -(EDGING_SIZE_RADIUS / 2) * Device.tableScale + Device.tableHeight / 2,
    borderRadius: (EDGING_SIZE_RADIUS * Device.tableScale) / 2,
    backgroundColor: colors.palette.black50,
  },

  ExtraTimerIcon: {
    opacity: 0,
    display: 'none',
    bottom: 8 * Device.tableScale,
    left: 70 * Device.tableScale,
    height: 28 * Device.tableScale,
    width: 28 * Device.tableScale,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: Z_INDEX_BLOCKS.TIMING_EXTRA_TIMER,
  },

  ExtraTimerText: {
    display: 'none',
    color: colors.palette.black,
    fontSize: 10,
    textAlign: 'center',
    left: 0,
    top: 2.5 * Device.tableScale,
    right: 0,
    bottom: 0,
    padding: 0,
    includeFontPadding: false,
  },
})
