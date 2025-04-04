import { Device } from '@utils'
import { palette } from '@theme'
import { StyleSheet } from 'react-native'
import { HEADER_HEIGHT } from '@constants'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const HEIGHT_SCALE  = Device.windowHeight / 800
export const WIDTH_SCALE = Device.windowWidth / 360
export const HEADER_CAROUSEL_HEIGHT = 240
export const HEADER_CONTENT_HEIGHT = 144 + HEADER_CAROUSEL_HEIGHT

export const styles = StyleSheet.create({
  Title: { color: palette.white, fontSize: 16 },
  PlayerContainer: {
    backgroundColor: palette.whiteT04,
    paddingTop: 24,
    marginBottom: 24
  },
  FooterContainer: {
    width: Device.windowWidth
  },
  MarginOffset: {
    marginTop: -16
  },
  ScreenContainer: {
    flex: 1,
    width: '100%',
    backgroundColor: palette.black0F
  },
  ContentContainerStyle: {
    paddingBottom: 60
  },
  HeaderContainer: {
    backgroundColor: palette.black00
  },
  InititalHeaderStyles: {
    position: 'absolute',
    zIndex: 20,
    top: 0,
    width: '100%',
    height: HEADER_HEIGHT
  },
  ScreenHeaderContainerStyles: {
    position: 'absolute',
    zIndex: 20,
    backgroundColor: palette.transparent
  }
})
