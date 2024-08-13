import { colors } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  BirthdayOverlay: {
    width: Device.screenWidth,
    height: 295,
    backgroundColor: colors.palette.transparent,
    position: 'absolute'
  } as ViewStyle,

  LottieViewContainer: {
    position: 'absolute',
    top: 0,
    right: 0,
    left: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  BirthdayLottie: {
    width: 300,
    height: 300
  },

  BirthdayCakeContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  BirthdayCake: {
    width: 30,
    height: 30
  } as ImageStyle,

  BirthdayBalloons: {
    position: 'absolute',
    right: -20,
    width: 50,
    height: 65
  } as ImageStyle
})
