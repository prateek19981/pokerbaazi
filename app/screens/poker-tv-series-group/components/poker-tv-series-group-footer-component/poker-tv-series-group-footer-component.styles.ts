
import { Device } from '@utils'
import { palette } from '@theme'
import { StyleSheet } from 'react-native'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const HEIGHT_SCALE  = Device.windowHeight / 800
export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  PlayerContainer: { backgroundColor: palette.whiteT04, paddingTop: 24, marginBottom: 24 },
  FooterContainer: { width: Device.windowWidth },
  MarginOffset: { marginTop: -16 },
  ScreenContainer: {
    flex: 1,
    width: '100%',
    backgroundColor: palette.black0F
  },
  HeaderContainer: {
    backgroundColor: palette.black00
  }
})