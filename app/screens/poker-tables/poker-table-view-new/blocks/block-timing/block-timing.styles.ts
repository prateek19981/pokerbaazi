import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-new.config'

export const TIMING_WIDTH = 68 * Device.tableScale
export const TIMING_HEIGHT = 68 * Device.tableScale
export const TIMING_CUTOFF = 60 * Device.tableScale

export const SPINNER_WIDTH_HEIGHT = 124 * Device.tableScale
export const SPINNER_TOP_LEFT = -27 * Device.tableScale

export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.TIMING_SPINNER,
    width: TIMING_WIDTH,
    height: TIMING_WIDTH,
  },

  Overflow: {
    width: '100%',
    height: '100%',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },

  ContainerSpinnerLottie: {
    position: 'absolute',
    top: SPINNER_TOP_LEFT,
    left: SPINNER_TOP_LEFT,
  },

  SpinnerLottie: {
    position: 'absolute',
    width: SPINNER_WIDTH_HEIGHT,
    height: SPINNER_WIDTH_HEIGHT,
  },

  AmountTextInput: {
    backgroundColor: colors.palette.black50,
    marginTop: (TIMING_WIDTH - (TIMING_WIDTH * 0.8)) / 2,
    borderRadius: TIMING_WIDTH * 0.8,
    width: TIMING_WIDTH * 0.8,
    height: TIMING_HEIGHT * 0.8,
    paddingVertical: 0,
    justifyContent: 'center',
    alignItems: 'center',
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 24,
    includeFontPadding: false,
    textAlign: 'center',
  },

})
