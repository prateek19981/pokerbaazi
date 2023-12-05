import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

import { colors } from '@theme'
import { commonShuffledStyles } from '../../styles'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight

export const styles = StyleSheet.create({
  ...commonShuffledStyles,
  LineContainer: { flexDirection: 'row', width: 0, overflow: 'hidden' } as ViewStyle,
  SuitStyle: { width: 19, height: 18, resizeMode: 'contain' } as ImageStyle,
  SuitInvertedStyle: { width: 19, height: 18, resizeMode: 'contain', transform: [{ rotate: 180 + 'deg' }] } as ImageStyle,
  DoubleSuitStyle: { width: 25, height: 12, resizeMode: 'contain' } as ImageStyle,
  Line: {
    flex: 1,
    height: 2,
    alignSelf: 'center',
    backgroundColor: colors.palette.orangeDark,
  } as ViewStyle,
  LineChalk: {
    flex: 1,
    height: 2,
    alignSelf: 'center',
    backgroundColor: colors.palette.chalk,
  } as ViewStyle,

})
