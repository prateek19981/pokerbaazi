import { ImageStyle, StyleSheet, TextStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

const containerHeight = 55 * Device.tableScale

export const styles = StyleSheet.create({

  HandStrengthInput: {
    color: colors.palette.yellow8D,
    fontSize: 20 * Device.tableScale,
    textAlign: 'center',
    paddingVertical: 0,
    paddingHorizontal: 40 * Device.tableScale,
    includeFontPadding: false,
  } as TextStyle,

  ImageBackground: {
    display: 'none',
    position: 'absolute',
    top: Device.tableHeight / 2 - 8 * Device.tableScale,
    justifyContent: "center",
    alignItems: 'center',
    alignSelf: 'center',
    height: containerHeight,
  } as ImageStyle

})
