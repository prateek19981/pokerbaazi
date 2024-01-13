import { StyleSheet, ViewStyle } from 'react-native'

export const RUN_METER_CIRCULAR_BG_RATIO = 1125 / 468
export const RUN_METER_CIRCULAR_NEEDLE_RATIO = 87 / 468
export const styles = StyleSheet.create({
  Container: {
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ProgressContainer: {
    position: 'absolute',
    transform: [
      { rotate: '-90deg' }
    ],
    opacity: 0.2,
  } as ViewStyle,

  RunMeterBgImage: {
    justifyContent: 'center',
    alignItems: 'center'
  },

  RunMeterNeedleImage: {
    justifyContent: 'center',
    alignItems: 'center',
  },
})
