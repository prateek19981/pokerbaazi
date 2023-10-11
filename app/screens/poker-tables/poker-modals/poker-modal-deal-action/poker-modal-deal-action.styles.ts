import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

const HEIGHT = 34
const WIDTH = 80
const MARGIN_LEFT = 14

export const styles = StyleSheet.create({

  ButtonDeal: {
    position: 'relative',
    bottom: 70 * Device.tableScale,
    zIndex: Z_INDEX_MODALS.DEAL_ACTION,
    width: WIDTH,
    height: HEIGHT,
    left: Device.screenWidth - WIDTH + MARGIN_LEFT,
  } as ViewStyle,

  ButtonDealGlowImage: {
    width: WIDTH,
    height: HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    paddingRight: MARGIN_LEFT,
  } as ImageStyle,

  HandShakeIconContainer: {
    width: 16,
    height: 16,
    marginRight: 6,
  } as ViewStyle,

  DealText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.white,
  } as TextStyle,
})
