import { Device } from '@utils'
import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  TableSoundButton: {
    height: 50,
    width: 50,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: Device.tableShift - 5 * Device.tableScale,
    right: 10,
    zIndex: 11,
    padding: 15,
  } as ViewStyle,

  SoundButton: {
    height: 45,
    width: 45,
    zIndex: 11,
  } as ImageStyle,

})
