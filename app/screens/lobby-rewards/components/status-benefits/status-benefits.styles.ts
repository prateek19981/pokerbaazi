import { Dimensions, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const tinyCarousel = {
  width: 288,
  height: 136,
  marginTop: 17,
}

export const mainCarousel = {
  width: Device.screenWidth,
  itemWidth: Device.screenWidth * 0.83,
}

export const styles = StyleSheet.create({

  TopContainer: {
    backgroundColor: colors.palette.white,
    flexGrow: 1,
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

  Spacer: {
    height: 20
  },

  ContainerStyle: {
    minHeight: Dimensions.get('screen').height / 2.3,
    flex: 1,
  }
})
