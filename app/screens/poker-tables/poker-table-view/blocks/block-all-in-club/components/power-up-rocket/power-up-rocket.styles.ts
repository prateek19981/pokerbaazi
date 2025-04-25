import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'

const ROCKET_SIZE = 28

export const styles = StyleSheet.create({

  AicPowerUpRocketContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  AicPowerUpRocket: {
    position: 'absolute',
    bottom: ROCKET_SIZE / 3,
    height: ROCKET_SIZE,
    width: ROCKET_SIZE
  } as ImageStyle,

  AicPowerUpTimer: {
    position: 'absolute'
  } as ViewStyle

})
