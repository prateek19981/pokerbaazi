import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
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
    borderRadius: 12,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  } as ViewStyle,

  HeaderText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 14,
    textAlign: 'center',
    marginVertical: 10,
    includeFontPadding: false
  } as TextStyle,

  ContentText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12,
    textAlign: 'center',
    marginVertical: 20,
    marginHorizontal: 24,
    includeFontPadding: false
  } as TextStyle,

  ButtonContainer: {
    backgroundColor: colors.palette.black46,
    width: 80,
    height: 40,
    borderRadius: 8,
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
    marginVertical: 10,
  } as ViewStyle,

  SecondHeader: {
    display: 'none',
  } as ViewStyle,

  FooterText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 20,
    marginHorizontal: 24,
    includeFontPadding: false
  } as TextStyle

})
