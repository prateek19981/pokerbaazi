import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const tinyCarousel = {
  width: Device.screenWidth - 40,
  height: 140,
  marginTop: 10,
}

export const mainCarousel = {
  width: Device.screenWidth,
  itemWidth: Device.screenWidth * 0.73,
}

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.white,
    flex: 1,
  } as ViewStyle,

  BackgroundImage: {
    ...StyleSheet.absoluteFillObject,
  } as ViewStyle,

  Card: {
    alignSelf: 'center',
    borderRadius: 16,
    marginBottom: 20,
    height: tinyCarousel.height,
    marginTop: tinyCarousel.marginTop,
    width: tinyCarousel.width,
    backgroundColor: colors.palette.white,
    shadowColor: colors.palette.shadowColor,
  } as ViewStyle,

  ListContentContainer: {
    paddingBottom: 10
  } as ViewStyle,

  ScrollView: {
    marginHorizontal: 12
  } as ViewStyle,

  PromotionalCard: {
    marginHorizontal: 18,
    marginTop: 34,
    marginBottom: 29
  } as ViewStyle,

  QuizTile: {
    marginHorizontal: 6,
    borderRadius: 10
  } as ViewStyle,
})
