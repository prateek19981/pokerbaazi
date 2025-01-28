import { Device } from '@utils'
import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  tabBarBlurView: {
    height: 100
  } as ViewStyle,
  tabBarNormalView: {
    height: 100,
    opacity: 0.95
  } as ViewStyle,
  NpsTopNotch: {
    height: 28,
    width: Device.screenWidth,
    top: -28,
    paddingBottom: 10,
    zIndex: 10,
    alignSelf: 'center'
  } as ImageStyle
})
