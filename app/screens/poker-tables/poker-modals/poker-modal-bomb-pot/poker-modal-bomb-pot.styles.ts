import { Device } from '@utils'
import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({

  BombPotContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    height: '100%',
    width: '100%'
  } as ViewStyle,

  BombPotAnimatedView: {
    position: 'absolute',
    top: Device.tableHeight * 0.4,
    alignItems: 'center',
    transformOrigin: 'bottom'
  } as ViewStyle,

  BombPotLottie: {
    height: 400 * Device.tableScale,
    width: 400 * Device.tableScale
  } as ViewStyle,

  BombPotAmountContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: Device.tableHeight * 0.2
  } as ViewStyle,

  BombPotAmountImage: {
    height: 48,
    width: 25
  } as ImageStyle,

  BombPotBBImage: {
    height: 48,
    width: 53
  } as ImageStyle,

  BombPotTextImage: {
    height: 24,
    width: 107
  } as ImageStyle

})
