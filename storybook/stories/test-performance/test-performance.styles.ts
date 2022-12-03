import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  Container: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.white,
  },

  TestButtonContainer: {
    marginHorizontal: 4,
    marginVertical: 2,
    borderWidth: 3,
    borderColor: colors.palette.white,
  },

  TestButton: {
    width: 60,
    alignItems: 'center',
    height: 17 * Device.tableScale,
    paddingVertical: 0,
    zIndex: 1000,
  },

  TestButtonTitle: {
    fontSize: 12,
    textAlign: 'center'
  },

  Point: {
    overflow: 'hidden',
    zIndex: 0,
    position: 'absolute',
    width: 16 * Device.tableScale,
    height: 16 * Device.tableScale,
    borderRadius: 16 * Device.tableScale,
    marginLeft: -8 * Device.tableScale + Device.tableWidth / 2,
    marginTop: -8 * Device.tableScale + Device.tableHeight / 2,
    backgroundColor: colors.palette.red,
    alignItems: 'center',
  },

})
