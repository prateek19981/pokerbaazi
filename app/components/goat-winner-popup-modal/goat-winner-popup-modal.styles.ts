import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, ViewStyle, ImageStyle, TextStyle } from 'react-native'

const aspectRatio = 360 / 525
export const styles = StyleSheet.create({
  ModalContainer: {
    width: Device.screenWidth,
    justifyContent: 'flex-end'
  } as ViewStyle,

  LottieContainer: {
    width: Device.screenWidth,
    height: Device.screenWidth / aspectRatio,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  Lottie: {
    width: Device.screenWidth,
    height: '100%'
  } as ImageStyle,

  ButtonContainer: {
    position: 'absolute',
    bottom: 42,
    width: Device.screenWidth - 64
  } as ViewStyle,

  Button: {
    marginHorizontal: 16,
    height: 48,
    borderRadius: 8,
    backgroundColor: colors.palette.yellow72,
    zIndex: 10,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  Title: {
    fontSize: 16,
    fontFamily: fonts.semibold,
    color: colors.palette.black212
  } as TextStyle
})
