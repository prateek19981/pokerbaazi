import { colors } from '@theme'
import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  OpenTableIconWrapper: {
    height: 20,
    width: 20,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: 0
  } as ViewStyle,

  IconRight: {
    right: 0,
    borderBottomLeftRadius: 6,
    borderTopRightRadius: 6,
    backgroundColor: colors.palette.green35
  } as ViewStyle,

  IconLeft: {
    left: 0,
    borderBottomRightRadius: 6,
    backgroundColor: colors.palette.black
  } as ViewStyle,

  Icon: {
    width: 10,
    height: 10,
    resizeMode: 'contain'
  } as ImageStyle
})
