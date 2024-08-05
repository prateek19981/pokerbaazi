import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'

export const styles = StyleSheet.create({

  ButtonChat: {
    position: 'absolute',
    bottom: 0,
    right: (6 * Device.tableScale) - Device.tableShiftHorizontal,
    height: 44,
    width: 44,
    borderRadius: 44,
    borderWidth: 2,
    borderColor: colors.palette.blue48,
    backgroundColor: colors.palette.black0E,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 11,
  } as ViewStyle,

})
