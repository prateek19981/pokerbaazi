import { StyleSheet } from 'react-native'
import { Device } from '@utils'

const scale = 1

export const styles = StyleSheet.create({
  Text: {
    textAlign: 'center',
    fontSize: 12 * Device.tableScale,
    lineHeight: 19 * Device.tableScale,
  },
})
