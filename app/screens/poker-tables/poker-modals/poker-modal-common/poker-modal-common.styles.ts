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
    backgroundColor: colors.modalBackgroundColor,
    borderColor: colors.modalBorderColor,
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
    backgroundColor: colors.modalHeaderBackgroundColor
  } as ViewStyle,

  HeaderText: {
    color: colors.modalHeaderTextColor,
    fontFamily: fonts.medium,
    fontSize: 18,
    textAlign: 'center',
    marginVertical: 10,
    lineHeight: 24,
    includeFontPadding: false
  } as TextStyle,

  SecondHeaderText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 14,
    textAlign: 'center',
    marginVertical: 10,
    includeFontPadding: false
  } as ViewStyle,

  SecondHeaderContentText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12,
    textAlign: 'center',
    marginVertical: 20,
    marginHorizontal: 24,
    includeFontPadding: false
  } as ViewStyle,

  SecondHeaderFooterText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 20,
    marginHorizontal: 24,
    includeFontPadding: false
  } as ViewStyle,

  ContentText: {
    color: colors.modalContentTextColor,
    fontFamily: fonts.regular,
    fontSize: 14,
    textAlign: 'center',
    marginVertical: 25,
    marginHorizontal: 24,
    includeFontPadding: false
  } as TextStyle,

  ButtonContainer: {
    backgroundColor: colors.modalButtonBackgroundColor,
    minWidth: 140,
    height: 44,
    marginHorizontal: 8,
    paddingHorizontal: 10,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ButtonContainerMore: {
    minWidth: 100,
  } as ViewStyle,

  ButtonText: {
    color: colors.modalButtonTextColor,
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
    borderTopColor: colors.noteSeparatorColor,
    paddingVertical: 24
  } as ViewStyle,

  NoteHeading: {
    color: colors.noteHeadingTextColor,
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 16,
    flex: 1
  } as TextStyle,

  Note: {
    color: colors.noteTextColor,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 16,
    flex: 7
  } as TextStyle,

})
