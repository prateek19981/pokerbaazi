import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from './colors/colors'
import { fonts } from './fonts'
import { Device } from '@utils'

export const BIG_BUTTON_WIDTH = Math.min(340, Device.screenWidth - 20)
export const BIG_BUTTON_HEIGHT = 54
export const BIG_BUTTON_BORDER_RADIUS = 8

export const commonStyles = StyleSheet.create({
  HeaderTitle: {
    fontSize: 18,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle,

  BigButton: {
    width: BIG_BUTTON_WIDTH,
    height: BIG_BUTTON_HEIGHT,
    borderRadius: BIG_BUTTON_BORDER_RADIUS,
  } as ViewStyle,
})
