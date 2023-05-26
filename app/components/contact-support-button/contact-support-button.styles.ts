import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  SupportButtonContainer: {
    alignSelf: 'flex-end',
    bottom: Device.isIOS ? Device.insetBottom + 44 : 58,
  } as ViewStyle,

  CallUsImage: {
    width: 117,
    height: 52
  } as ImageStyle,

  ChatWithUsImage: {
    width: 129,
    height: 52
  } as ImageStyle,

})
