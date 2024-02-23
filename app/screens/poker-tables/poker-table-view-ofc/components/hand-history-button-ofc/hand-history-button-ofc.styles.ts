import { colors } from '@theme'
import { Device } from '@utils'
import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({

  ButtonHand: {
    position: 'absolute',
    bottom: 40 * Device.tableScale,
    left: 10,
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
