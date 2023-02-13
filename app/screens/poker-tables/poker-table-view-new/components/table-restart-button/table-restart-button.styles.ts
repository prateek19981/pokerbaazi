import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    top: Device.tableShift - Device.tableScale,
    left: 10,
    zIndex: 15,
  } as ViewStyle,

  TableRestartButton: {
    height: 50,
    width: 50,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
  } as ViewStyle,

  RestartButton: {
    height: 45,
    width: 45,
    zIndex: 11,
  } as ImageStyle,

  RestartText: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.regular,
    textAlign: 'center',
    marginTop: 2,
  },
})
