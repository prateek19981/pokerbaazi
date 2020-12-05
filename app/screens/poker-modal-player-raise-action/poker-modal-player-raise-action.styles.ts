import { colors, fonts } from '@theme'
import { StyleSheet } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  Container: {
    bottom: 0,
    marginBottom: Device.insetBottom,
  },

  ButtonContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginHorizontal: 20,
    zIndex: 6,
    bottom: 17,
    height: 450,
  },

  RaiseMultipleContainer: {
    flex: 2,
    flexDirection: 'row',
  },

  ButtonCommon: {
    flex: 1,
    paddingHorizontal: 5,
  },

  RaiseContainer: {
    flex: 1,
    paddingHorizontal: 5,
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
    width: 80,
    marginBottom: 5,
  },

  Slider: {
    alignSelf: 'flex-end',
    height: 260,
  },

  ButtonRaise: {
    backgroundColor: colors.palette.orange15,
  },

  ButtonRaiseContainer: {
    width: '100%',
  },

  ButtonRaiseCommon: {
    backgroundColor: colors.palette.green4E,
  },

  TableButtonTitle: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 14,
  },

  SliderButtonContainer: {
    position: 'absolute',
    top: '40%',
    left: Device.windowWidth - (Device.isIOS ? 179 : 177),
    borderColor: colors.palette.grey4F,
    borderTopStartRadius: 8,
    borderBottomStartRadius: 8,
    borderWidth: 2,
    borderEndWidth: 0,
    zIndex: 101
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
