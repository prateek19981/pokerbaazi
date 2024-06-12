import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const LEFT_START = -Device.screenWidth / 2
export const LEFT_END = 0
export const RIGHT_START = Device.screenWidth
export const RIGHT_END = Device.screenWidth / 2

export const styles = StyleSheet.create({
  Container: {
    width: Device.screenWidth,
    height: Device.screenHeight,
  } as ViewStyle,

  LeftImage: {
    position: 'absolute',
    width: Device.screenWidth / 2,
    height: Device.screenHeight,
    transform: [
      { translateX: LEFT_START }
    ]
  },

  RightImage: {
    position: 'absolute',
    width: Device.screenWidth / 2,
    height: Device.screenHeight,
    transform: [
      { translateX: RIGHT_START }
    ]
  },

  CenterImage: {
    position: 'absolute',
    width: Device.screenWidth / 2,
    height: Device.screenWidth / 2,
    top: Device.screenHeight / 2 - ((Device.screenWidth / 2) / 2),
    left: Device.screenWidth / 2 - ((Device.screenWidth / 2) / 2),
  },

  LottieView: {
    width: Device.screenWidth,
    height: Device.screenHeight
  }

})
