import { StyleSheet, TextStyle } from 'react-native'
import { actionBottomPlacement } from './../constants'
import { colors } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    position: 'absolute',
    display: 'none',
    bottom: actionBottomPlacement,
    zIndex: Z_INDEX_MODALS.PLAYER_POST_BLINDS
  },

  ButtonContainer: {
    alignItems: 'center',
    flexDirection: 'row'
  },

  Button: {
    width: 150 * Device.tableScale,
    maxWidth: 160 * Device.tableScale,
    alignSelf: 'flex-start'
  },

  PostBlindText: {
    color: colors.palette.white,
    textAlign: 'left',
    fontSize: 12 * Device.tableScale,
    lineHeight: 14 * Device.tableScale,
    marginHorizontal: 5 * Device.tableScale,
    width: 200 * Device.tableScale
  } as TextStyle
})
