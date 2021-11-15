import { StyleSheet } from 'react-native'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../poker-table-view/poker-table-view.config'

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
})
