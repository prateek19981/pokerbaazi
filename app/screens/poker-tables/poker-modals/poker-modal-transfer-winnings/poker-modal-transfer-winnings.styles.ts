import { StyleSheet, TextStyle, ViewStyle } from "react-native"
import { Z_INDEX_MODALS } from "../../poker-table-view/poker-table-view.config"
import { colors, fonts } from "@theme"
import { POPUP_WIDTH } from "../constants"
import { Device } from "@utils"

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
    backgroundColor: colors.palette.black111,
    flexDirection: 'row',
    justifyContent: 'center'
  } as ViewStyle,

  HeaderText: {
    color: colors.modalHeaderTextColor,
    fontFamily: fonts.medium,
    fontSize: 16,
    textAlign: 'center',
    marginVertical: 10,
    lineHeight: 24,
    includeFontPadding: false,
    marginLeft: 5
  } as TextStyle,

  ButtonContainer: {
    backgroundColor: colors.modalButtonPositiveBackgroundColor,
    minWidth: 140,
    height: 44,
    marginHorizontal: 4,
    paddingHorizontal: 10,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ButtonText: {
    color: colors.modalButtonTextColor,
    fontFamily: fonts.regular,
    fontSize: 14,
    textAlign: 'center',
    padding: 0,
    includeFontPadding: false,
  } as TextStyle,

  Slider: {
    height: 60,
    width: Device.screenWidth,
  } as ViewStyle,

  MaxLabelStyle: {
    width: 77,
    right: -8,
    top: -22,
  } as ViewStyle,

  SliderContainer: {
    alignSelf: 'center',
    width: '100%',
  } as ViewStyle,

  DescriptionBox: {
    marginHorizontal: 16
  } as ViewStyle,

  LabelStyle: {
    color: colors.palette.whiteFF
  } as TextStyle,

  MinRange: {
    color: colors.palette.greyBDB,
    fontSize: 12,
    lineHeight: 20
  } as TextStyle,

  MaxRange: {
    color: colors.palette.greyBDB,
    fontSize: 12,
    lineHeight: 20
  } as TextStyle,

  Note: {
    color: colors.palette.greyBDB,
    fontSize: 12,
    lineHeight: 20,
    marginBottom: 5,
    marginTop: 10
  } as TextStyle,

  RangeSliderContainer: {
    paddingVertical: 40,
  } as ViewStyle,

  TopUpIcon: {
    height: 24,
    width: 24,
    flexDirection: 'row',
  } as ViewStyle,

  TopUpArrow: {
    position: 'relative',
    bottom: -18,
    left: -6
  },
})
