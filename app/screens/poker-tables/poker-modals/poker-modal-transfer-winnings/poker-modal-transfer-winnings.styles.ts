import { StyleSheet, TextStyle, ViewStyle, Platform, ImageStyle } from 'react-native'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { colors, fonts } from '@theme'
import { POPUP_WIDTH } from '../constants'
import { Device } from '@utils'

const DEFINED_SPACING = 16

export const styles = StyleSheet.create({
  Modal: {
    zIndex: Z_INDEX_MODALS.COMMON_MODAL,
    alignItems: 'center'
  } as ViewStyle,

  ModalContainer: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  ModalContentContainer: {
    borderTopLeftRadius: DEFINED_SPACING,
    borderTopRightRadius: DEFINED_SPACING,
    backgroundColor: colors.palette.black0E1,
    borderColor: colors.palette.black0E1
  } as ViewStyle,

  Container: {
    width: POPUP_WIDTH,
    padding: DEFINED_SPACING,
    paddingBottom: Device.insetBottom || DEFINED_SPACING
  } as ViewStyle,

  Header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8
  } as ViewStyle,

  HeaderText: {
    color: colors.modalHeaderTextColor,
    fontFamily: fonts.medium,
    fontSize: DEFINED_SPACING,
    includeFontPadding: false
  } as TextStyle,

  ButtonContainer: {
    backgroundColor: colors.palette.green0F,
    minWidth: 140,
    height: 44,
    marginHorizontal: 4,
    paddingHorizontal: 10,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ButtonText: {
    color: colors.modalButtonTextColor,
    fontFamily: fonts.regular,
    fontSize: 16,
    textAlign: 'center',
    padding: 0,
    includeFontPadding: false
  } as TextStyle,

  MaxLabelStyle: {
    top: -35,
    right: -2,
    backgroundColor: colors.palette.blue141,
    paddingHorizontal: 6,
    ...Platform.select({
      android: {
        paddingVertical: 0
      },
      ios: {
        paddingVertical: 6
      }
    }),
    borderRadius: 5
  } as ViewStyle,

  LabelTextStyle: {
    color: colors.palette.white,
    fontSize: 13,
    fontFamily: fonts.medium,
    flex: 1,
    minWidth: 30,
    width: '100%',
    textAlign: 'center'
  } as TextStyle,

  SliderContainer: {
    alignSelf: 'center',
    width: '100%',
    marginTop: 24
  } as ViewStyle,

  DescriptionBox: {
    marginVertical: DEFINED_SPACING,
    borderRadius: DEFINED_SPACING,
    backgroundColor: colors.palette.black252,
    padding: DEFINED_SPACING
  } as ViewStyle,

  DescriptionText: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.regular,
    paddingVertical: 3
  } as TextStyle,

  NoteContainer: {
    paddingTop: 11,
    borderTopWidth: 1,
    borderTopColor: colors.palette.white14,
    marginTop: 12
  } as ViewStyle,

  Note: {
    color: colors.palette.greyBDB,
    fontSize: 12,
    fontFamily: fonts.regular
  } as TextStyle,

  RangeSliderContainer: {
    paddingVertical: 56
  } as ViewStyle,

  SliderStyles: {
    height: 6
  } as ViewStyle,

  DisabledSliderStyle: {
    backgroundColor: colors.palette.white20
  } as ViewStyle,

  CheckBoxContainer: {
    padding: 0,
    margin: 0,
    marginLeft: 0,
    backgroundColor: colors.palette.transparent,
    marginTop: 14
  } as ViewStyle,

  CheckBoxText: {
    color: colors.palette.gre7A7,
    fontSize: 14,
    fontFamily: fonts.regular,
    fontWeight: '500',
    marginLeft: 6
  } as TextStyle,

  CheckedText: {
    color: colors.palette.greyE6E
  } as TextStyle,

  TopUpIcon: {
    height: 24,
    width: 24,
    flexDirection: 'row'
  } as ViewStyle,

  TopUpArrow: {
    position: 'relative',
    bottom: -18,
    left: -6
  } as ImageStyle

})
