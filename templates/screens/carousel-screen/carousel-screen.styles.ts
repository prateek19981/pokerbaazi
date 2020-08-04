import { StyleSheet, ViewStyle } from 'react-native'

export const carouselStyles = StyleSheet.create({

  Container: {
    flex: 1,
  } as ViewStyle,

  ScrollViewContainer: {
    flex: 0.7,
  } as ViewStyle,

  SlideContainer: {
    width: 300,
  } as ViewStyle,

  WelcomeContainer: {
    flex: 1,
    alignItems: 'center',
    marginVertical: 20,
  } as ViewStyle,
})
