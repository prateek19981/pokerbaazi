import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const PADDING_HORIZONTAL = 20
const BORDER_RADIUS = 12
const BUTTON_HEIGHT = 54
const BUTTON_WIDTH = Math.min(Device.screenWidth, 450) - (PADDING_HORIZONTAL * 2)

export const styles = StyleSheet.create({
  ButtonContainer: {
    backgroundColor: colors.palette.lightblue,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: BORDER_RADIUS,
    height: BUTTON_HEIGHT,
    width: BUTTON_WIDTH,
    flexDirection: 'row',
  } as ViewStyle,

  ButtonText: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.medium,
    marginRight: 8,
  } as TextStyle,

  TextContainer: { margin: 10 } as ViewStyle,

  ErrorText: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: colors.palette.red,
    marginVertical: 20,
    textAlign: 'center'
  } as TextStyle,
})
