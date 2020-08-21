import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    height: Device.screenHeight,
    width: Device.screenWidth,
    zIndex: 3,
    position: 'absolute',
  } as ViewStyle,
  ModalBackground: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
  ModalContainer: {} as ViewStyle,
  ModalWrapper: {
    flex: 1,
  } as ViewStyle,
  CloseButtonContainer: {
    backgroundColor: colors.palette.grey9D,
    height: 4,
    width: 32,
    borderRadius: 5,
    margin: 6,
    alignSelf: 'center',
  } as ViewStyle,

  HitSlop: {
    top: 20,
    bottom: 20,
    left: 50,
    right: 50,
  },
  ModalHeaderContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: colors.palette.white,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
  } as ViewStyle,

  ModalHeaderTitle: {
    fontSize: 16,
    color: colors.palette.black24,
    fontFamily: fonts.medium,
  } as TextStyle,
})
