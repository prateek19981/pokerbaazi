import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { actionBottomPlacement } from '../constants'

const BUTTON_WIDTH = 116
const BUTTON_HEIGHT = 36
export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    bottom: actionBottomPlacement,
    left: 16,
    zIndex: Z_INDEX_MODALS.STRADDLE,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    backgroundColor: colors.palette.green4E,
    height: BUTTON_HEIGHT,
    width: BUTTON_WIDTH,
    borderRadius: 6,
    marginHorizontal: 5 * Device.tableScale,
  } as ViewStyle,

  RabbitButtonText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textAlign: 'center',
    includeFontPadding: false,
  } as TextStyle,

  TapToRevealContainer: {
    position: 'absolute',
    bottom: actionBottomPlacement + BUTTON_HEIGHT,
    left: 16,
    zIndex: Z_INDEX_MODALS.STRADDLE,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  } as ViewStyle,

  TapLottieContainer: {
    transform: [{ rotate: '180deg' }],
  } as ViewStyle,

  TapLottie: {
    width: BUTTON_HEIGHT,
    height: BUTTON_HEIGHT,
  },

  TapText: {
    color: colors.palette.white,
    fontSize: 11,
    fontFamily: fonts.semibold,
    textAlign: 'center',
    marginBottom: 4,
  } as TextStyle,
})
