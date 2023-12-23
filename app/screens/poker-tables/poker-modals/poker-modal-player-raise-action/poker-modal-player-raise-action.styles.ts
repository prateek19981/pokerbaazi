import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { actionBottomPlacement } from './../constants'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

export const styles = StyleSheet.create({

  Container: {
    left: 0,
    right: 0,
    top: 0,
    bottom: actionBottomPlacement,
    zIndex: Z_INDEX_MODALS.PLAYER_RAISE_ACTION,
    opacity: 0,
  } as ViewStyle,

  Backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
  } as ViewStyle,

  SubContainer: {
    paddingHorizontal: 15
  } as ViewStyle,

  ButtonContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 450,
  } as ViewStyle,

  RaiseMultipleContainer: {
    flex: 2,
    flexDirection: 'row',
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
  } as ViewStyle,

  RaiseSlider: {
    height: 260,
    justifyContent: 'center',
  } as ViewStyle,

  SliderTextContainer: {
    backgroundColor: colors.palette.black1AD8,
    borderColor: colors.palette.grey4F,
    borderRadius: 8,
    borderWidth: 2,
    width: 80,
    marginBottom: 5,
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  } as TextStyle,

  Slider: {
    alignSelf: 'flex-end',
    height: 260,
  } as ViewStyle,

  ButtonRaise: {
    backgroundColor: colors.palette.orange15,
    borderRadius: 4,
    flex: 0.915,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  RaiseButtonTitle: {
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
  } as ViewStyle,

  AddButtonContainer: {
    borderTopStartRadius: 5,
  } as ViewStyle,

  SubtractButtonContainer: {
    borderBottomStartRadius: 5,
  } as ViewStyle,

  ModalContainer: {
    justifyContent: 'flex-end',
  } as ViewStyle,

  Modal: {
    zIndex: 101,
  } as ViewStyle,

  InputContainer: {
    borderBottomWidth: 0,
    paddingHorizontal: 0,
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.yellow0B,
    textAlign: 'center',
    minWidth: 10,
  } as ViewStyle,

  InputText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.yellow0B,
    textAlign: 'center',
  } as TextStyle,

  DividerContainer: {
    height: 1,
    backgroundColor: colors.palette.grey4F,
  } as ViewStyle,

  LottieContainer: {
    display: 'none',
  },

  pulseLottie: {
    position: 'absolute',
    width: 60,
    height: 30,
    bottom: (Device.isAndroid ? 23 : 15) * Device.tableScale,
    right: (Device.isAndroid ? 10 : 7) * Device.tableScale,
  },

  pointerLottie: {
    position: 'absolute',
    bottom: (Device.isAndroid ? 5 : 3) * Device.tableScale,
    right: (Device.isAndroid ? 3 : 2) * Device.tableScale,
    width: 60,
    height: 60,
    transform: [{ rotate: '-10deg' }],
  }
})
