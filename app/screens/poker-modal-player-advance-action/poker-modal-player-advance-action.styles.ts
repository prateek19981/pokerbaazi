import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../poker-tables/poker-table-view/poker-table-view.config'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    width: Device.screenWidth,
    bottom: Device.insetBottom + Device.verticalScale(6),
    // bottom: Device.insetBottom + Device.verticalScale(2),
    zIndex: Z_INDEX_MODALS.PLAYER_ADVANCE_ACTION,
    alignItems: 'center',
    flexDirection: 'row',
    marginHorizontal: 5,
  },

  ButtonContainer: {
    alignItems: 'center',
    flexDirection: 'row',
  },

  ButtonCommon: {
    flex: 1,
    marginHorizontal: 5 * Device.tableScale,
  },

  ButtonFastFold: {
    flex: 1,
    borderRadius: 4,
    backgroundColor: colors.palette.redAE3,
  } as ViewStyle,

  TableButtonTitle: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 14,
    textAlign: 'center'
  }
})
