import { Device } from '@utils'
import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({

  FestivitiesContainer: {
    pointerEvents: 'none',
    zIndex: 0,
    position: 'absolute',
    top: -Device.tabBarHeight + 10
  } as ViewStyle,

  FestivitiesLottie: {
    width: Device.screenWidth,
    height: Device.screenWidth
  } as ViewStyle

})
