import { StyleSheet, TextStyle } from 'react-native'
import { actionBottomPlacement } from './../constants'
import { colors } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    position: 'absolute',
    display: 'none',
    bottom: actionBottomPlacement,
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
    width: 200,
  } as TextStyle
})
