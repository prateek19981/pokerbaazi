import { StyleSheet, TextStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    position: 'absolute',
    display: 'none',
    bottom: Device.insetBottom + Device.verticalScale(6),
    zIndex: Z_INDEX_MODALS.PLAYER_POST_BLINDS,
  },

  ButtonContainer: {
    alignItems: 'center',
    flexDirection: 'row'
  },

  Button: {
    width: 150,
    maxWidth: 150,
  },

  PostBlindText: {
    color: colors.palette.white,
    textAlign: 'left',
    fontSize: 12,
    lineHeight: 14,
    marginHorizontal: 5,
  } as TextStyle
})
