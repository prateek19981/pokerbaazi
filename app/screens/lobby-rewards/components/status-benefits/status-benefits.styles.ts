import { Dimensions, ImageBackground, ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '../../../../utils/device'

export const tinyCarousel = {
  width: 288,
  height: 136,
  marginTop: 17,
}

export const mainCarousel = {
  width: Device.screenWidth,
  itemWidth: Device.screenWidth * 0.83,
}

const { width, height } = Dimensions.get('window')

export const styles = StyleSheet.create({

  TopContainer: {
    backgroundColor: colors.palette.white,
    flex: 1,
  } as ViewStyle,

  TopContainerContent: {
    paddingHorizontal: 18,
  } as ViewStyle,

  AllTearBenefitsButtonContainer: {
    alignItems: 'center',
  } as ViewStyle,

  BenefitsButtonTitle: {
    fontSize: 12,
    lineHeight: 14,
    fontFamily: fonts.regular,
    color: colors.palette.blue67,
  } as TextStyle,

  BenefitsButton: {
    borderRadius: 16,
    borderColor: colors.palette.blue67,
    borderWidth: 1,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  BenefitsButtonContainer: {
    marginVertical: 14,
    width: 220,
  } as ViewStyle,
})
