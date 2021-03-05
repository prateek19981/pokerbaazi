import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  OpenTableIconWrapper: {
    height: 20,
    width: 20,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: 0,
  } as ViewStyle,

  IconRight: {
    right: 0,
    borderBottomLeftRadius: 6,
    borderTopRightRadius: 6,
    backgroundColor: colors.palette.green35,
  },

  IconLeft: {
    left: 0,
    borderBottomRightRadius: 6,
    backgroundColor: colors.palette.black
  },

  Icon: {
    width: 10,
    height: 10,
    resizeMode: 'contain'
  } as ImageStyle
})
