import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-new.config'

export const TIMING_WIDTH = 62 * Device.tableScale
export const TIMING_HEIGHT = 62 * Device.tableScale
export const TIMING_CUTOFF = 56 * Device.tableScale

export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.TIMING_SPINNER,
    width: TIMING_WIDTH,
    height: TIMING_HEIGHT,
  },

  Overflow: {
    width: '100%',
    height: '100%',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },

  Spinner: {
    position: 'absolute',
    top: -(TIMING_WIDTH * 0.475),
    width: TIMING_WIDTH * 1.95,
    height: TIMING_WIDTH * 1.95,
  },

  GlowImage: {
    position: 'absolute',
    width: TIMING_WIDTH * 1.95,
    height: TIMING_WIDTH * 1.95,
  },

  AmountTextInput: {
    marginTop: TIMING_WIDTH * 0.085,
    backgroundColor: colors.palette.black50,
    borderRadius: TIMING_WIDTH * 0.425,
    width: TIMING_WIDTH * 0.85,
    height: TIMING_HEIGHT * 0.85,
    paddingVertical: 0,
    justifyContent: 'center',
    alignItems: 'center',
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: TIMING_WIDTH * 0.5,
    includeFontPadding: false,
    textAlign: 'center',
  },

})
