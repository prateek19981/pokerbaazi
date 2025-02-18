import { Device } from '@baazi-games/rn-utils-device'
import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

export const DEAL_IMAGE_SIZE = 36 * Device.tableScale

export const styles = StyleSheet.create({
  DealContainer: {
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.DEAL_STATUS,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  DealFlagImage: {
    width: DEAL_IMAGE_SIZE,
    height: DEAL_IMAGE_SIZE
  } as ImageStyle,

  Message: {
    position: 'absolute',
    color: colors.palette.black00,
    top: 7.5 * Device.tableScale,
    left: 8.5 * Device.tableScale,
    fontSize: 8.5 * Device.tableScale,
    fontFamily: fonts.semibold,
    textAlign: 'center'
  } as TextStyle
})
