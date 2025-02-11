import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'
import { USER_INFO_THROWABLE_CONTAINER_HEIGHT } from '../../../constants'

export const styles = StyleSheet.create({

  ThrowableContainer: {
    borderTopWidth: 0.5,
    borderTopColor: colors.sideDrawerSeparatorColorV2,
    backgroundColor: colors.sideDrawerBackgroundColorV2,
    height: USER_INFO_THROWABLE_CONTAINER_HEIGHT
  } as ViewStyle,

  ThrowObjectNewIcon: {
    height: Device.horizontalScale(30),
    width: Device.horizontalScale(30),
    position: 'absolute',
    right: 2,
    top: 2
  } as ImageStyle,

  ThrowObjectIcon: {
    height: Device.horizontalScale(72),
    width: Device.horizontalScale(72),
    marginVertical: Device.verticalScale(5),
    marginHorizontal: Device.horizontalScale(5)
  } as ImageStyle,

  DisabledThrowIcon: {
    opacity: 0.3
  } as ImageStyle

})
