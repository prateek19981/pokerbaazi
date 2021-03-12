import { colors, fonts } from '@theme'
import { StyleSheet } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: Device.insetBottom + Device.verticalScale(11),
    zIndex: 100,
  },

  SubContainer: {
    paddingHorizontal: 15 * Device.tableScale
  },

  ButtonContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    zIndex: 6,
    height: 450,
  },

  RaiseMultipleContainer: {
    flex: 2,
    flexDirection: 'row',
  },

  ButtonCommon: {
    flex: 1,
    marginEnd: 10,
    borderRadius: 4
  },

  RaiseContainer: {
    alignItems: 'center',
    position: 'absolute',
    right: 15 * Device.tableScale,
    bottom: 35 * Device.tableScale
  },

  SliderContainer: {
    backgroundColor: colors.palette.black1AD8,
    borderColor: colors.palette.grey4F,
    borderTopStartRadius: 8,
    borderTopEndRadius: 8,
    borderWidth: 2,
    width: 80,
    borderBottomWidth: 0,
  },

  SliderTextContainer: {
    backgroundColor: colors.palette.black1AD8,
    borderColor: colors.palette.grey4F,
    borderRadius: 8,
    borderWidth: 2,
    width: 80,
    marginBottom: 5,
  },

  Slider: {
    alignSelf: 'flex-end',
    height: 260,
  },

  ButtonRaise: {
    backgroundColor: colors.palette.orange15,
    borderRadius: 4,
  },

  ButtonRaiseContainer: {
    flex: 0.915,
  },

  ButtonRaiseCommon: {
    backgroundColor: colors.palette.green4E,
    borderRadius: 4,
  },

  ButtonRaiseCommonDisabled: {
    backgroundColor: colors.palette.green4E,
    borderRadius: 4,
    opacity: 0.2,
  },

  TableButtonTitle: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 14,
  },

  SliderButtonContainer: {
    position: 'absolute',
    top: '48%',
    right: 104 * Device.tableScale,
    borderColor: colors.palette.grey4F,
    borderTopStartRadius: 8,
    borderBottomStartRadius: 8,
    borderWidth: 2,
    borderEndWidth: 0,
    zIndex: 6
  },

  AddButtonContainer: {
    borderTopStartRadius: 5,
  },

  SubtractButtonContainer: {
    borderBottomStartRadius: 5,
  },

  SliderButton: {
    backgroundColor: colors.palette.black1AD8,
    width: 60,
  },

  SliderButtonText: {
    fontSize: 30,
    fontFamily: fonts.bold,
  },

  ModalContainer: {
    justifyContent: 'flex-end',
  },

  Modal: {
    zIndex: 101,
  },

  InputContainer: {
    borderBottomWidth: 0,
    paddingHorizontal: 0,
    height: 40,
  },

  InputUnderline: {
    borderBottomWidth: 0,
  },

  InputText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.yellow0B,
    textAlign: 'center',
  },

  DividerContainer: {
    height: 1,
    backgroundColor: colors.palette.grey4F,
  }
})
