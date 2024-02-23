import { StyleSheet } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  Container: {
    position: "absolute",
    width: Device.tableScale * 35,
    height: Device.tableScale * 35,

  },

  Backer: {
    width: '100%',
    height: '100%',
  },

})
