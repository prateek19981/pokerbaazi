import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

const containerHeight = 55 * Device.tableScale

export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    alignSelf: 'center',
  } as ViewStyle,

  HandStrengthInput: {
    color: colors.palette.orange20,
    fontSize: 20 * Device.tableScale,
    textAlign: 'center',
    paddingVertical: 0,
    paddingHorizontal: 40 * Device.tableScale,
    includeFontPadding: false,
  } as TextStyle,

  ImageBackground: {
    display: 'none',
    justifyContent: "center",
    alignItems: 'center',
    height: containerHeight,
  } as ImageStyle

})
