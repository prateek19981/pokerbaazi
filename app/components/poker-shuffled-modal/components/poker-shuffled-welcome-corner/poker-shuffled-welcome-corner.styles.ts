import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { HEIGHT_SCALE, commonShuffledStyles } from '../../styles'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const styles = StyleSheet.create({
  ...commonShuffledStyles,
  TopPosition: { position: 'absolute', top: 61, left: 78 } as ViewStyle,
  BottomPosition: { position: 'absolute', bottom: 61, right: 78 } as ViewStyle,
  WelcomeHeart: {
    height: 33 * HEIGHT_SCALE,
    aspectRatio: 1,
    marginBottom: 66 * HEIGHT_SCALE,
  } as ViewStyle,
  WelcomeDiamond: {
    height: 33 * HEIGHT_SCALE,
    width: 25 * HEIGHT_SCALE
  } as ViewStyle,
  WelcomeSpade: {
    height: 33 * HEIGHT_SCALE,
    aspectRatio: 1
  } as ViewStyle,
  WelcomeClub: {
    height: 33 * HEIGHT_SCALE,
    aspectRatio: 1,
    marginBottom: 66 * HEIGHT_SCALE,
  } as ViewStyle,

  DecoratorTopLeft: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 174 * HEIGHT_SCALE,
    height: 210 * HEIGHT_SCALE,
    resizeMode: 'contain',
  } as ImageStyle,
  DecoratorBottomRight: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 174 * HEIGHT_SCALE,
    height: 210 * HEIGHT_SCALE,
    resizeMode: 'contain',
  } as ImageStyle,
})
