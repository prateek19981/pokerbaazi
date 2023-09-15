import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { Device } from '@utils'
import { POPUP_WIDTH } from '../constants'

export const styles = StyleSheet.create({

  Modal: {
    zIndex: Z_INDEX_MODALS.COMMON_MODAL,
    alignItems: 'center',
  } as ViewStyle,

  Container: {
    backgroundColor: colors.palette.black22,
    borderColor: colors.palette.black1A,
    width: POPUP_WIDTH,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingBottom: Device.insetBottom || 14
  } as ViewStyle,

  ModalContainer: {
    justifyContent: 'flex-end',
  } as ViewStyle,

  Header: {
    paddingHorizontal: 15,
    paddingVertical: 5,
    alignItems: 'center',
    backgroundColor: colors.palette.black1C
  } as ViewStyle,

  HeaderText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 18,
    textAlign: 'center',
    marginVertical: 10,
    lineHeight: 24,
    includeFontPadding: false
  } as TextStyle,

  ContentText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    textAlign: 'center',
    marginVertical: 25,
    marginHorizontal: 24,
    includeFontPadding: false
  } as TextStyle,

  ButtonContainer: {
    backgroundColor: colors.palette.black2D,
    minWidth: 140,
    height: 44,
    marginHorizontal: 12,
    paddingHorizontal: 10,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ButtonText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    textAlign: 'center',
    padding: 0,
    includeFontPadding: false,
  } as TextStyle,

  ButtonsContainer: {
    flexDirection: 'row',
    marginHorizontal: 15,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  NoteContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    justifyContent: 'flex-start',
    borderTopWidth: 1,
    borderTopColor: colors.palette.grey08,
    paddingVertical: 24
  } as ViewStyle,

  NoteHeading: {
    color: colors.palette.greyA6A,
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 16,
    flex: 1
  } as TextStyle,

  Note: {
    color: colors.palette.grey909,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 16,
    flex: 7
  } as TextStyle,

})
