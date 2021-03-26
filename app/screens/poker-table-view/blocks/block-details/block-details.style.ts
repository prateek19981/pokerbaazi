import { colors } from '@theme'
import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    bottom: 170 * Device.tableScale,
    left: '50%',
    width: 240 * Device.tableScale,
    marginLeft: -120 * Device.tableScale,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  TableName: {
    color: colors.palette.whiteFF,
    marginRight: 8 * Device.tableScale,
    fontSize: 10,
    opacity: 0.35
  } as TextStyle,

})
