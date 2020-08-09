import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '../../../../app/theme'

export const lobbyTinyCarouselStyles = StyleSheet.create({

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

  LottieWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 32,
  } as ViewStyle,

})
