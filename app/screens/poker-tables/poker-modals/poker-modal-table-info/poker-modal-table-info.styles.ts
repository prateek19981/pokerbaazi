import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { Device } from '@utils'
import { POPUP_WIDTH } from '../constants'

export const styles = StyleSheet.create({
  Modal: {
    zIndex: Z_INDEX_MODALS.COMMON_MODAL
  } as ViewStyle,

  Container: {
    backgroundColor: colors.palette.black18,
    borderColor: colors.palette.black1A,
    width: POPUP_WIDTH - 60,
    marginHorizontal: (Device.screenWidth - (POPUP_WIDTH - 60)) / 2,
    borderRadius: 16,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  } as ViewStyle,

  Header: {
    paddingHorizontal: 15,
    paddingVertical: 5
  } as ViewStyle,

  HeaderText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 18,
    textAlign: 'left',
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
    // marginHorizontal: 24,
    includeFontPadding: false,
    lineHeight: 20,
  } as TextStyle,

  ButtonContainer: {
    backgroundColor: colors.palette.white15,
    width: 119,
    height: 36,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ButtonText: {
    color: colors.palette.greyE9E,
    fontFamily: fonts.regular,
    fontSize: 16,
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
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 24
  } as ViewStyle,

})
