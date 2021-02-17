import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const height = 70
const width = 70

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    left: (-width / 2) * Device.tableScale + Device.tableWidth / 2,
    top: (-height / 2) * Device.tableScale + Device.tableHeight / 2,
    width: width * Device.tableScale,
    height: height * Device.tableScale,
    justifyContent: 'center',
  } as ViewStyle,
  CloudBlob: {
    ...StyleSheet.absoluteFillObject,
  } as ViewStyle,
  Particle: {
    position: 'absolute',
    width: 10 * Device.tableScale,
    height: 10 * Device.tableScale,
    left: (-10 / 2) * Device.tableScale + Device.tableWidth / 2,
    top: (-10 / 2) * Device.tableScale + Device.tableHeight / 2,
    zIndex: 1,
  } as ImageStyle,
  WinnerImage: {
    height: 120 * Device.tableScale,
    left: -25 * Device.tableScale,
    position: 'absolute',
    top: -27 * Device.tableScale,
    width: 120 * Device.tableScale,
    zIndex: 1,
  } as ImageStyle,
  WinnerImageAnim: {
    position: 'absolute',
    left: (-25 - width / 2) * Device.tableScale + Device.tableWidth / 2,
    top: (-25 - height / 2) * Device.tableScale + Device.tableHeight / 2,
    height: 120 * Device.tableScale,
    width: 120 * Device.tableScale,
    zIndex: 1,
  } as ImageStyle,

  AmountTextContainer: {
    width: 60 * Device.tableScale,
    height: 60 * Device.tableScale,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  AmountText: {
    width: 70 * Device.tableScale,
    marginTop: -16 * Device.tableScale,
    color: colors.palette.yellowE3,
    fontFamily: fonts.medium,
    textAlign: 'center',
    fontSize: 18 * Device.tableScale,
    zIndex: 1,
  } as TextStyle,
})
