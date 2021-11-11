import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  LottieIcon: {
    height: 42,
    width: 42,
  } as ImageStyle,

  LottieLabel: {
    marginTop: 12,
    fontSize: 10,
    color: colors.inverseBlackWhiteColor,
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
    padding: 10,
    height: 120,
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  TinyCarouselItem: {
    flex: 1
  } as ViewStyle,

  TinyCarouselImage: {
    width: 42,
    height: 42,
  } as ImageStyle,

  TinyCarouselImagePlaceholder: {
    width: 42,
    height: 42,
    borderRadius: 4
  } as ImageStyle,
})
