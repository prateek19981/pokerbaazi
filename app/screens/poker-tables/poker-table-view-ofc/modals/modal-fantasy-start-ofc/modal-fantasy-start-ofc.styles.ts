import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.black10,
    borderColor: colors.modalBorderColor,
    width: Device.screenWidth,
    height: Device.screenHeight,
  } as ViewStyle,

  LeftImage: {
    position: 'absolute',
    width: Device.screenWidth / 2,
    height: Device.screenHeight,
    transform: [
      { translateX: -Device.screenWidth / 2 }
    ]
  },

  RightImage: {
    position: 'absolute',
    width: Device.screenWidth / 2,
    height: Device.screenHeight,
    transform: [
      { translateX: Device.screenWidth }
    ]
  },

  CenterImage: {
    position: 'absolute',
    width: Device.screenWidth / 1.79,
    height: Device.screenHeight / 4,
    top: Device.screenHeight / 2.66,
    left: Device.screenWidth / 4.5
  },

  LottieView: {
    width: Device.screenWidth,
    height: Device.screenHeight
  }

})
