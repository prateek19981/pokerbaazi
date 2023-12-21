import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'

export const styles = StyleSheet.create({

  ThrowableContainer: {
    backgroundColor: colors.modalHeaderBackgroundColor,
    height: Device.horizontalScale(72) + Device.verticalScale(10),
  } as ViewStyle,

  ThrowObjectNewIcon: {
    height: Device.horizontalScale(30),
    width: Device.horizontalScale(30),
    position: 'absolute',
    right: 2,
    top: 2,
  } as ImageStyle,

  ThrowObjectIcon: {
    height: Device.horizontalScale(72),
    width: Device.horizontalScale(72),
    marginVertical: Device.verticalScale(5),
    marginHorizontal: Device.horizontalScale(5)
  } as ImageStyle,
})
