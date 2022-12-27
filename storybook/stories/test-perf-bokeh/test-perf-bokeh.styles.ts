import { StyleSheet } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  Container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.black,
    overflow: 'hidden',
  },

  Bokeh: {
    position: 'absolute',
    borderRadius: Device.tableScale * 9999,
  },

})
