import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

export const styles = StyleSheet.create({
  Container: {
    display: 'none',
    position: 'relative',
    bottom: 70 * Device.tableScale,
    right: 0,
    zIndex: Z_INDEX_MODALS.DEAL_ACTION,
    alignItems: 'flex-end'
  } as ViewStyle,

  ButtonDeal: {
    justifyContent: 'flex-end',
    alignItems: 'center',
    zIndex: Z_INDEX_MODALS.DEAL_ACTION,
    flexDirection: 'row',
    paddingLeft: 15,
    width: 58
  } as ViewStyle,

  ButtonDealGlowImage: {
    position: 'absolute',
    right: -20,
    width: 80,
    height: 33,
  } as ImageStyle,

  HandShakeIconContainer: {
    position: 'absolute',
    right: 28,
    width: 18,
    height: 18,
  } as ViewStyle,

  DealText: {
    fontSize: 11,
    lineHeight: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    marginLeft: 16
  } as TextStyle,
})
