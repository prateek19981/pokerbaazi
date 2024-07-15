import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  Container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.black,
    overflow: 'hidden',
  } as ViewStyle,

  Bokeh: {
    position: 'absolute',
    borderRadius: Device.tableScale * 9999,
  } as ViewStyle,

})
