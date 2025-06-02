import { Device } from '@baazi-games/rn-utils-device'
import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

export const DEAL_IMAGE_SIZE = 16 * Device.tableScale

export const styles = StyleSheet.create({
  DealContainer: {
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.DEAL_STATUS,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  DealFlagImage: {
    width: DEAL_IMAGE_SIZE,
    height: DEAL_IMAGE_SIZE,
    justifyContent: 'center',
    alignItems: 'center'
  },

  Message: {
    position: 'absolute',
    color: colors.palette.white,
    top: (Device.isAndroid ? -0.86 : 0.8) * Device.tableScale,
    fontSize: 8 * Device.tableScale,
    fontFamily: fonts.bold,
    textAlign: 'center'
  } as TextStyle
})
