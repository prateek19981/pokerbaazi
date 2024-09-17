import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

const PADDING_BOTTOM = Device.isIOS ? (Device.insetBottom || 14) : (Device.insetBottom || 14)
const PADDING_HORIZONTAL = 20
const BUTTON_HEIGHT = 54
const BUTTON_WIDTH = Math.min(Device.screenWidth, 450) - (PADDING_HORIZONTAL * 2)

export const makeStyles = (colors: Record<string, Record<string, string>>): {
  Container: ViewStyle
  ChangeButtonText: TextStyle
  ChangeButton: ViewStyle
  HeaderContainer: ViewStyle
  icon: ImageStyle
  ContentContainer: ViewStyle
  ProceedButton: ViewStyle
  ButtonRadius: ViewStyle
  label: TextStyle
} => StyleSheet.create({

  Container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.palette.white
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.palette.blue04
  } as ViewStyle,

  ContentContainer: {
    flex: 1,
    width: BUTTON_WIDTH,
    alignItems: 'center',
    paddingBottom: PADDING_BOTTOM,
    paddingTop: 16
  } as ViewStyle,

  ChangeButton: {
    backgroundColor: colors.palette.green04,
    borderRadius: 16,
    height: BUTTON_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ButtonRadius: {
    borderRadius: 5
  } as ViewStyle,

  ChangeButtonText: {
    fontSize: 16,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    textAlign: 'center',
    lineHeight: 23
  } as TextStyle,

  label: {
    marginTop: 32,
    marginBottom: 37,
    textAlign: 'center',
    paddingHorizontal: 18,
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.grey646
  } as TextStyle,

  icon: {
    width: 40,
    height: 37,
    alignSelf: 'center'
  } as ImageStyle,

  ProceedButton: { width: '100%' } as ViewStyle

})
