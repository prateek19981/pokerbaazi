import { colors } from '@theme'
import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const HEIGHT_SCALE  = Device.windowHeight / 800
export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.black00
  } as ViewStyle,

  HeaderTitle: {
    fontSize: 16
  } as TextStyle,

  ContentContainer: {
    flexGrow: 1,
    paddingBottom: 60
  } as ViewStyle,

  ContentContainerWithButton: {
    flexGrow: 1,
    paddingBottom: Device.isIOS ? 120 : 110
  } as ViewStyle,

  NPSBanner: {
    height: Device.screenWidth / 1.29
  } as ViewStyle,

  CarouselContainer: {
    height: 186
  } as ViewStyle,

  SpacePaginationContainer: {
    bottom: 0
  } as ViewStyle,

  ScrollableHeaderStyle: {
    backgroundColor: colors.palette.black00
  } as ViewStyle

})
