import { colors, fonts } from '@theme'
import { StyleSheet } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    width: Device.screenWidth,
    position: 'absolute',
    bottom: 100,
    top: 0,
    justifyContent: 'flex-end',
  },
  ButtonContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  ButtonSubContainer: {
    flex: 2,
    flexDirection: 'row',
  },
  ButtonCommon: {
    flex: 1,
    paddingHorizontal: 5,
    marginBottom: 20,
  },
  RaiseContainer: {
    flex: 1,
    paddingHorizontal: 5,
    marginBottom: 20,
    alignItems: 'center',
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
    paddingHorizontal: 10,
    width: 80,
    marginBottom: 5,
  },
  Slider: {
    alignSelf: 'flex-end',
    height: 260,
  },
  ButtonFold: {
    backgroundColor: colors.palette.redAE3,
  },
  ButtonCall: {
    backgroundColor: colors.palette.green4E,
  },
  ButtonRaise: {
    backgroundColor: colors.palette.orange15,
  },
  ButtonRaiseCommon: {
    backgroundColor: colors.palette.green4E,
  },
  ButtonTitle: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 14,
  },
  SliderButtonContainer: {
    position: 'absolute',
    top: '20%',
    left: -62,
    borderColor: colors.palette.grey4F,
    borderTopStartRadius: 8,
    borderBottomStartRadius: 8,
    borderWidth: 2,
    borderEndWidth: 0,
  },
  SliderButton: {
    backgroundColor: colors.palette.black1AD8,
    width: 60,
    borderRadius: 0,
  },
  SliderButtonText: {
    fontSize: 30,
    fontFamily: fonts.bold,
  },
  Modal: {
    justifyContent: 'flex-end',
  },
  ModalContentContainer: {
    bottom: -17,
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
  },
})
