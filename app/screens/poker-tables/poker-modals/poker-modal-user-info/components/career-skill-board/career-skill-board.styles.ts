import { Device } from '@utils'
import { StyleSheet, ViewStyle } from 'react-native'
import { POPUP_WIDTH } from '../../../constants'

export const styles = StyleSheet.create({
  ModalStyle: {
    width: Device.screenWidth,
    height: Device.screenHeight,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  InnerContainer: {
    height: Math.min(Math.round(Device.screenHeight * 0.8), 700),
    alignItems: 'center',
    justifyContent: 'center',
    width: POPUP_WIDTH
  } as ViewStyle
})
