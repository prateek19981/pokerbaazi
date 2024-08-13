import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, ViewStyle, ImageStyle, TextStyle } from 'react-native'

const aspectRatio = 360 / 490
export const styles = StyleSheet.create({
  ModalContainer: {
    justifyContent:'flex-end'
  } as ViewStyle,

  LottieContainer: {
    width: Device.screenWidth,
    height: Device.screenWidth / aspectRatio,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  Lottie: {
    width: '100%',
    height: '100%',
  } as ImageStyle,

  ButtonContainer: {
    position: 'absolute',
    bottom: Device.isIOS ? 42 : 32,
    width: Device.screenWidth,
  } as ViewStyle,

  Button: {
    marginHorizontal: 16,
    height: 48,
    borderRadius: 8,
    backgroundColor: colors.palette.green0F,
    zIndex: 10,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  Title: {
    fontSize: 16,
    fontFamily: fonts.medium,
  } as TextStyle,
})
