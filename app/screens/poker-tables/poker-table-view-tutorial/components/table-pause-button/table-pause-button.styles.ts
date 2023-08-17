import { Device } from '@baazi-games/rn-utils-device'
import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'

const barHeight = Math.ceil(12 * Device.tableScale)
const BUTTON_WIDTH = 50 * Device.tableScale
const BUTTON_HEIGHT = 50 * Device.tableScale

export const styles = StyleSheet.create({
  TablePauseButton: {
    height: BUTTON_HEIGHT,
    width: BUTTON_WIDTH,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: Device.tableHeight + 1.25 * Device.tableShift + 2 * Device.tableScale - barHeight,
    left: Device.screenWidth / 2 - BUTTON_WIDTH / 2,
    zIndex: 14,
    padding: 15 * Device.tableScale,
  } as ViewStyle,

  PauseButton: {
    height: 42 * Device.tableScale,
    width: 42 * Device.tableScale,
  } as ImageStyle,

})
