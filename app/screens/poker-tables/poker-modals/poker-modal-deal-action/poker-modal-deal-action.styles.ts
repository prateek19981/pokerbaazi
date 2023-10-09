import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

export const styles = StyleSheet.create({
  Container: {
    zIndex: Z_INDEX_MODALS.DEAL_ACTION,
    paddingLeft: 15,
    bottom: 80 * Device.tableScale,
    right: -13,
    alignSelf: 'flex-end',
  } as ViewStyle,

  ButtonDealGlowImage: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 80,
    height: 34,
    paddingStart: 10
  } as ImageStyle,

  HandShakeIconContainer: {
    width: 18,
    height: 18,
    marginEnd: 5
  } as ViewStyle,

  DealText: {
    fontSize: 11,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle
})
