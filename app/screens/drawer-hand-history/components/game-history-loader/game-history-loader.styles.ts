import { Device } from '@baazi-games/rn-utils-device'
import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  LoaderContainer: {
    marginHorizontal: 16,
    marginVertical: 16
  } as ViewStyle,

  GameHistoryShimmer: {
    height: 136,
    width: '100%',
    marginBottom: 16,
    borderRadius: 16
  } as ViewStyle,

  HandHistorySessionShimmer: {
    height: 215
  } as ViewStyle,

  SavingsInfoShimmer: {
    height: 240,
    width: Device.horizontalScale(345),
    marginLeft: -Device.horizontalScale(14)
  } as ViewStyle,

  HandInfoShimmer: {
    height: 412
  } as ViewStyle
})
