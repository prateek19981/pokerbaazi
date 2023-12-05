import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { HEIGHT_SCALE, commonShuffledStyles } from '../../styles'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const styles = StyleSheet.create({
  ...commonShuffledStyles,
  WelcomeLottie: {
    height: 57 * HEIGHT_SCALE,
    width: 77 * HEIGHT_SCALE,
    marginBottom: 10 * HEIGHT_SCALE,
    marginLeft: -10 * HEIGHT_SCALE,
    alignSelf: 'flex-end',
  } as ViewStyle,

  ScaleLottie: { transform: [{ scale: 1.8 }] } as ViewStyle,

  ContentContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  LineContainer: {
    alignSelf: 'flex-start',
    paddingHorizontal: 31,
  } as ViewStyle,

  DescriptionContainer: {
    marginBottom: 33 * HEIGHT_SCALE,
  } as ViewStyle,
  TitleWithLottieContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  } as ViewStyle,
  PokerbaaziTitleContainer: {
    flexDirection: 'row',
  } as ViewStyle,
  WidthGap: {
    marginRight: 20 * HEIGHT_SCALE,
  } as ViewStyle,
  UsernameContainer: { marginTop: 33 * HEIGHT_SCALE } as ViewStyle,

})
