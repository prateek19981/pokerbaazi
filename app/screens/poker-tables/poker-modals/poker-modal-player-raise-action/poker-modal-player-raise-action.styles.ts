import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { actionBottomPlacement } from './../constants'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

export const styles = StyleSheet.create({

  Container: {
    left: 0,
    right: 0,
    bottom: actionBottomPlacement,
    zIndex: Z_INDEX_MODALS.PLAYER_RAISE_ACTION,
    display: 'none',
    position: 'relative',
    opacity: 0
  } as ViewStyle,

  SubContainer: {
    paddingHorizontal: 15
  } as ViewStyle,

  ButtonContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    // zIndex: 6,
    height: 450,
  } as ViewStyle,

  RaiseMultipleContainer: {
    flex: 2,
    flexDirection: 'row',
  } as ViewStyle,

  ButtonCommon: {
    flex: 1,
    marginEnd: 10,
    borderRadius: 4
  } as ViewStyle,

  RaiseContainer: {
    alignItems: 'center',
    position: 'absolute',
    right: 14,
    bottom: 35,
  } as TextStyle,

  SliderContainer: {
    backgroundColor: colors.palette.black1AD8,
    borderColor: colors.palette.grey4F,
    borderTopStartRadius: 8,
    borderTopEndRadius: 8,
    borderWidth: 2,
    width: 80,
    borderBottomWidth: 0
  } as TextStyle,

  SliderTextContainer: {
    backgroundColor: colors.palette.black1AD8,
    borderColor: colors.palette.grey4F,
    borderRadius: 8,
    borderWidth: 2,
    width: 80,
    marginBottom: 5,
  } as TextStyle,

  Slider: {
    alignSelf: 'flex-end',
    height: 260,
  } as ViewStyle,

  ButtonRaise: {
    backgroundColor: colors.palette.orange15,
    borderRadius: 4,
  } as ViewStyle,

  ButtonRaiseContainer: {
    flex: 0.915,
  } as ViewStyle,

  ButtonRaiseCommon: {
    backgroundColor: colors.palette.green4E,
    borderRadius: 4,
  } as ViewStyle,

  ButtonRaiseCommonDisabled: {
    display: 'none',
  } as ViewStyle,

  TableButtonTitle: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 14,
  } as TextStyle,

  SliderButtonContainer: {
    position: 'absolute',
    top: '48%',
    right: 109,
    borderColor: colors.palette.grey4F,
    borderTopStartRadius: 8,
    borderBottomStartRadius: 8,
    borderWidth: 2,
    borderEndWidth: 0,
    // zIndex: 6,
  } as ViewStyle,

  AddButtonContainer: {
    borderRadius: 0,
    borderTopStartRadius: 5,
  } as ViewStyle,

  SubtractButtonContainer: {
    borderRadius: 0,
    borderBottomStartRadius: 5,
  } as ViewStyle,

  SliderButton: {
    borderRadius: 0,
    backgroundColor: colors.palette.black1AD8,
    width: 60,
  } as ViewStyle,

  SliderButtonText: {
    fontSize: 30,
    fontFamily: fonts.bold,
  } as TextStyle,

  ModalContainer: {
    justifyContent: 'flex-end',
  } as ViewStyle,

  Modal: {
    zIndex: 101,
  } as ViewStyle,

  InputContainer: {
    borderBottomWidth: 0,
    paddingHorizontal: 0,
    height: 40,
  } as ViewStyle,

  InputUnderline: {
    borderBottomWidth: 0,
  } as TextStyle,

  InputText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.yellow0B,
    textAlign: 'center',
  } as TextStyle,

  DividerContainer: {
    height: 1,
    backgroundColor: colors.palette.grey4F,
  } as ViewStyle
})
