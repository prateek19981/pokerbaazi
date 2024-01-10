import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  UpdateNudgeContainer: {
    paddingRight: 10,
    bottom: Device.isIOS ? Device.insetBottom + 54 : 68
  } as ViewStyle,

  MissionNudgeContainer: {
    padding: 10,
    bottom: Device.isIOS ? Device.insetBottom + 54 : 68
  } as ViewStyle,

  LottieView: {
    height: 60,
    width: 60,
    transform: [{ scale: 0.85 }]
  } as ViewStyle,

})
