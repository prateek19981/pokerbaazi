import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  PaginationDots: {
    position: 'absolute',
    bottom: 4,
    right: 0,
    left: 0
  } as ViewStyle,

  UpdateNudgeContainer: {
    bottom: 0,
  } as ViewStyle,

  MissionNudgeContainer: {
    bottom: 0,
  } as ViewStyle,

  LottieView: {
    height: 60,
    width: 60,
    transform: [{ scale: 0.85 }]
  } as ViewStyle,
  CarousalContainer: {
    position: 'absolute',
    bottom: Device.isIOS ? Device.insetBottom + 45 : 58,
  } as ViewStyle,
})
