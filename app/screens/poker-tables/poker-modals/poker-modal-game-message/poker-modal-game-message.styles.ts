import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { MODAL_WIDTH } from '../constants'

export const styles = StyleSheet.create({
  Container: {
    position: 'relative',
    left: 0,
    right: 0,
    top: -275,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: Z_INDEX_MODALS.TOURNEY_MESSAGE,
  } as ViewStyle,

  Message: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.medium,
    lineHeight: 16,
    fontSize: 11,
    paddingTop: 8,
    paddingBottom: 18
  } as TextStyle,

  MessageBG: {
    width: MODAL_WIDTH - 20
  } as ImageStyle,

  KnowMoreBG: {
    flexDirection: 'row',
    position: 'relative',
    top: -10,
    padding: 2
  },

  KnowMore: {
    paddingHorizontal: 5,
    color: colors.palette.greyD3D,
    fontSize: 11,
    fontFamily: fonts.regular,
    lineHeight: 16
  } as TextStyle,

})
