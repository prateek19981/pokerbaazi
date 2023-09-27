import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { actionBottomPlacement } from './../constants'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    flexDirection: 'row',
    alignContent: 'flex-start',
    alignItems: 'center',
    position: 'absolute',
    bottom: actionBottomPlacement,
    marginHorizontal: 5,
    zIndex: Z_INDEX_MODALS.JOIN_WAITING_LIST,
    alignSelf: 'flex-start',
  } as ViewStyle,

  ShowContainer: {
    position: 'absolute',
    display: 'flex',
  } as ViewStyle,

  Button: {
    width: 140,
    maxWidth: 140,
    height: 36,
    marginLeft: 10,
  } as ViewStyle,

  WaitingListText: {
    width: 120,
    position: 'absolute',
    bottom: actionBottomPlacement - 54,
    marginLeft: 20,
    textAlign: 'center',
    fontSize: 12,
    lineHeight: 14,
    color: colors.palette.white,
  } as TextStyle,

  JoinSimilarButton: {
    width: 140,
    height: 34,
    marginTop: -2,
    marginLeft: 10,
    backgroundColor: colors.palette.green4E,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  } as ViewStyle,

  JoinSimilarButtonDisabled: {
    backgroundColor: colors.palette.grey61,
    marginHorizontal: 0,
  } as ViewStyle,

  JoinSimilarText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
    includeFontPadding: false,
    marginHorizontal: 6,
  } as TextStyle,
})
