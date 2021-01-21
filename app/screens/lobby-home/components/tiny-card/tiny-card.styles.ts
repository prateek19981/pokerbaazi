import { Dimensions, ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({

  LottieIcon: {
    height: 42,
    width: 42,
  } as ImageStyle,

  LottieLabel: {
    marginTop: 12,
    fontSize: 10,
    color: colors.palette.black,
  } as TextStyle,

  LottieView: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  Container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 32,
    paddingVertical: 10,
    width: Dimensions.get('window').width - 40,
    height: 120,
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  TinyCarouselImage: {
    width: 42,
    height: 42,
  } as ImageStyle,
})
