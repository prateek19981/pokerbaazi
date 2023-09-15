import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { POPUP_WIDTH } from '../constants'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Modal: {
    zIndex: Z_INDEX_MODALS.COMMON_MODAL,
    alignItems: 'center',
  } as ViewStyle,

  Container: {
    backgroundColor: colors.palette.black18,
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
    backgroundColor: colors.palette.orange15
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
    color: colors.palette.greyBDB,
    fontFamily: fonts.regular,
    fontSize: 14,
    textAlign: 'left',
    marginVertical: 10,
    includeFontPadding: false,
    lineHeight: 20,
  } as TextStyle,

  ButtonContainer: {
    backgroundColor: colors.palette.green04,
    minWidth: 140,
    height: 44,
    marginHorizontal: 4,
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

  ContentContainer: {
    flexDirection: 'row',
    marginHorizontal: 15,
    justifyContent: 'space-around',
    alignItems: 'center',
  } as ViewStyle,

  Image: {
    marginRight: 16
  } as ImageStyle,

  Description: {
    marginVertical: 25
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

  ButtonsContainer: {
    flexDirection: 'row',
    marginHorizontal: 15,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

})
