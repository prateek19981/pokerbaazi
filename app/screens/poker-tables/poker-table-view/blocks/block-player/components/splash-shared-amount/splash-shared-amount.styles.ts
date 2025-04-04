import { fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  AmountText: {
    fontSize: 18 * Device.tableScale,
    fontFamily: fonts.bold,
    width: '100%'
  } as TextStyle,

  InnerText: {
    fontFamily: fonts.bold
  } as TextStyle,

  SplashOffload: {
    width: 220 * Device.tableScale,
    height: 220 * Device.tableScale,
    position: 'absolute',
    bottom: -40 * Device.tableScale,
    marginLeft: -10 * Device.tableScale
  } as ViewStyle

})
