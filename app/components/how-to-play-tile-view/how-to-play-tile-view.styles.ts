import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device/index'

export const styles = StyleSheet.create({

  Container: {
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center'
  } as ViewStyle,

  LearnImage: {
    height: '100%',
    width: Device.screenWidth - 54,
    borderRadius: 12,
    overflow: 'hidden'
  } as ImageStyle

})
