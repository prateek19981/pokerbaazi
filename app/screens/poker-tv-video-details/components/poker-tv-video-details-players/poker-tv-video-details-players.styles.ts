import { Device } from '@utils'
import { palette } from '@theme'
import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  PlayerContainer: {
    backgroundColor: palette.transparent,
    marginTop: -8
  } as ViewStyle,

  FooterContainer: {
    width: Device.windowWidth
  } as ViewStyle,

  MarginOffset: {
    marginTop: -16
  } as ViewStyle,

  ScreenContainer: {
    flex: 1,
    width: '100%',
    backgroundColor: palette.black0F
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: palette.black00
  } as ViewStyle,

  ImageContainer: {
    width: 80,
    height: 80
  } as ImageStyle,
})