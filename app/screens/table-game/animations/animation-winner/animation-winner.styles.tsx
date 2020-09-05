import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

const height = 60
const width = 60

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    left: (-width / 2) * Device.tableScale + Device.tableWidth / 2,
    top: (-height / 2) * Device.tableScale + Device.tableHeight / 2,
    width,
    height,
  } as ViewStyle,
  CloudBlob: {
    ...StyleSheet.absoluteFillObject,
  } as ViewStyle,
  Particle: {
    position: 'absolute',
    width: 10,
    height: 10,
    left: ((-width + 30) / 2) * Device.tableScale + Device.tableWidth / 2,
    top: ((-height + 30) / 2) * Device.tableScale + Device.tableHeight / 2,
    // left: 30,
    // top: 30,
    // marginLeft: -10,
    // marginTop: -10,
    zIndex: 1
  } as ViewStyle,
  WinnerImage: {
    height: 120,
    left: -30,
    position: 'absolute',
    top: -30,
    width: 120,
    zIndex: 3,
  } as ImageStyle,
  WinnerImageAnim: {
    position: 'absolute',
    left: (-30 - width / 2) * Device.tableScale + Device.tableWidth / 2,
    top: (-30 - height / 2) * Device.tableScale + Device.tableHeight / 2,
    height: 120,
    width: 120,
    zIndex: 3,
  } as ImageStyle,

  AmountTextContainer: {
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  AmountText: {
    width: 60,
    color: colors.palette.yellowE3,
    fontFamily: 'FiraSans-Medium',
    textAlign: 'center',
    fontSize: 16,
    zIndex: 110,
  } as TextStyle,
})
