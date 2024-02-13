import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const styles = StyleSheet.create({
  CarousalContainer: {
    marginBottom: 10
  } as ViewStyle,

  PaginationContainer: {
    position: 'absolute',
    bottom: -36,
    width: Device.screenWidth,
  } as ViewStyle,

  PaginationDot: {
    width: 8,
    height: 8,
    borderRadius: 5,
    marginHorizontal: 0,
    opacity: 1,
    backgroundColor: colors.palette.white
  } as ViewStyle,
})
