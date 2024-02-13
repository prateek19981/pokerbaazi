import { HEADER_HEIGHT } from '@components'
import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: Device.screenWidth,
    height: HEADER_HEIGHT,
    backgroundColor: colors.palette.blackT85
  } as ViewStyle,

  ContainerBlur: {
    backgroundColor: colors.palette.transparent
  } as ViewStyle,

  BlurView: {
    width: '100%',
    height: '100%',
  } as ViewStyle
})
