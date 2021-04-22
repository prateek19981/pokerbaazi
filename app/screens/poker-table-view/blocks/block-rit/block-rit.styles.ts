import { ImageStyle, StyleSheet } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  RitImage: {
    display: 'none',
    position: 'relative',
    alignSelf: 'center',
    top: Device.tableHeight / 2 + 50 * Device.tableScale,
    justifyContent: "center",
    alignItems: 'center',
    height: 60,
    width: 206,
  } as ImageStyle

})
