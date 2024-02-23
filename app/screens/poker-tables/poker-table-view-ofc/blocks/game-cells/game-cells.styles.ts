import { StyleSheet } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  // eslint-disable-next-line react-native/no-color-literals
  Container: {
    position: 'absolute',
    // width: 50 * Device.tableScale,
    // height: 70 * Device.tableScale,
    // borderRadius: 5 * Device.tableScale,
    backgroundColor: 'rgba(0, 0, 0, 0.10)',
  },

  ContainerLarge: {
    width: 50 * Device.tableScale,
    height: 70 * Device.tableScale,
    borderRadius: 5.0 * Device.tableScale,
  },

  ContainerLarger: {
    width: 45 * Device.tableScale,
    height: 63 * Device.tableScale,
    borderRadius: 4.5 * Device.tableScale,
  },

  ContainerDefault: {
    width: 35 * Device.tableScale,
    height: 49 * Device.tableScale,
    borderRadius: 3.5 * Device.tableScale,
  },

  ContainerSmaller: {
    width: 30 * Device.tableScale,
    height: 42 * Device.tableScale,
    borderRadius: 3.0 * Device.tableScale,
  },

  ContainerSmall: {
    width: 25 * Device.tableScale,
    height: 35 * Device.tableScale,
    borderRadius: 2.5 * Device.tableScale,
  },

  // eslint-disable-next-line react-native/no-color-literals
  Border: {
    // position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 4 * Device.tableScale,
    borderWidth: 2 * Device.tableScale,
    borderColor: '#FFF205',
    borderStyle: 'solid',
    zIndex: 10,
  },

})
