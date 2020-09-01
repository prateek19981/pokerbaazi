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
    left: 30,
    top: 30,
    marginLeft: -10,
    marginTop: -10,
    zIndex: 200
  } as ViewStyle,
  WinnerImage: {
    height: 120,
    left: -30,
    position: 'absolute',
    top: -30,
    width: 120,
    zIndex: 100,
  } as ImageStyle,

  AmountTextContainer: {
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  AmountText: {
    color: colors.palette.yellowE3,
    fontFamily: 'FiraSans-Medium',
    alignSelf: 'center',
    fontSize: 16,
    zIndex: 110,
  } as TextStyle,
})
