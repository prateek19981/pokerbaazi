import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '../../../utils/device'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ModalStyle: {
    bottom: 0
  } as ViewStyle,

  Container: {
    justifyContent: 'flex-end',
    bottom: 0
  } as ViewStyle,

  PlaylistModal: {
    height: Device.screenHeight - Device.verticalScale(211),
    backgroundColor: colors.palette.white,
    bottom: 0,
    justifyContent: 'center',
  } as ViewStyle,

  Image: {
    height: 70,
    width: 70
  } as ImageStyle,

})
