import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { commonShuffledStyles } from '../../styles'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const styles = StyleSheet.create({
  ...commonShuffledStyles,

  DecoratorTopLeft: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 174,
    height: 210,
    resizeMode: 'contain',
  } as ImageStyle,
  DecoratorBottomRight: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 174,
    height: 210,
    resizeMode: 'contain',
  } as ImageStyle,

  ContentContainer: { justifyContent: 'center', alignItems: 'center' } as ViewStyle,
  LineContainer: { alignSelf: 'flex-start', paddingHorizontal: 31 } as ViewStyle,
  DescriptionContainer: {
    height: 30,
  } as ViewStyle,
})
