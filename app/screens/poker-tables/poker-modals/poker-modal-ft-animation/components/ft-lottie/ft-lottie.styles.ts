import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

export const styles = StyleSheet.create({
  MainContainer: {
    position: 'absolute',
    height: '100%',
    width: '100%'
  } as ViewStyle,

  InnerContainer: {
    position: 'absolute',
    top: Device.tableShift,
    left: Device.tableShiftHorizontal,
    height: Device.tableHeight,
    width: Device.tableWidth
  } as ViewStyle,

  Lottie: {
    height: '100%',
    width: '100%'
  } as ViewStyle
})
