import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    left: -15 * Device.tableScale + Device.tableWidth / 2,
    top: -10 * Device.tableScale + Device.tableHeight / 2,
    zIndex: 1.3,
  } as ViewStyle,
  Highlight: {
    marginLeft: -2,
    marginTop: -2,
    height: 44 * Device.tableScale,
    width: 34 * Device.tableScale,
    backgroundColor: colors.palette.blue01,
    borderRadius: 5,
  },
  Card: {
    height: 40 * Device.tableScale,
    width: 30 * Device.tableScale,
  } as ViewStyle,
})
