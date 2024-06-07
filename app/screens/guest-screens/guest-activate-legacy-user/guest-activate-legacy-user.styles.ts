import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import {
  BORDER_RADIUS,
  BUTTON_HEIGHT,
  BUTTON_WIDTH,
  CC_WIDTH,
  PADDING_BOTTOM,
  PADDING_TOP,
  SPACING,
} from '../guest-login-mobile-number/guest-login-mobile-number.styles'

export const styles = StyleSheet.create({
  ScreenHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 9999,
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  BackgroundImageContainer: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.palette.blue04,
  } as ViewStyle,

  LoginContainer: {
    backgroundColor: colors.cardViewBackgroundColor,
    paddingTop: PADDING_TOP,
    paddingBottom: PADDING_BOTTOM,
    zIndex: 90,
    alignItems: 'center',
    justifyContent: 'space-between',
  } as ViewStyle,

  Container: {
    flex: 1,
  } as ViewStyle,

  KeyboardContainer: {
    flex: 1,
  } as ViewStyle,

  BgImageContainer: {
    flex: 1,
    alignItems: 'center',
  } as ViewStyle,

  BrandLogoContainer: {
    height: '100%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 28,
  } as ViewStyle,

  TitleContainer: {
    alignItems: 'center',
  } as ViewStyle,

  TitleImage: {
    height: '38%',
    width: '48%',
  } as ImageStyle,

  Infographic: {
    height: Device.windowWidth * 0.82,
    width: Device.windowWidth * 0.82,
    position: 'absolute',
    alignSelf: 'center',
  } as ImageStyle,

  InfographicLeft: {
    height: 100,
    width: 50,
    position: 'absolute',
    marginTop: Device.windowWidth * 0.41,
  } as ImageStyle,

  InfographicRight: {
    height: 100,
    width: 50,
    position: 'absolute',
    right: 0,
    marginTop: Device.windowWidth * 0.86,
  } as ImageStyle,

  TitleText: {
    color: colors.palette.white,
    fontFamily: fonts.bold,
    fontSize: 18,
    lineHeight: 24,
    marginTop: 24,
  } as TextStyle,

  SubTitleText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 14,
    width: BUTTON_WIDTH,
    textAlign: 'center',
    marginTop: 12,
  } as TextStyle,

  CountryCodeContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: BUTTON_HEIGHT,
    width: CC_WIDTH,
    borderTopLeftRadius: BORDER_RADIUS,
    borderBottomLeftRadius: BORDER_RADIUS,
    backgroundColor: colors.palette.greyE6,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  CountryCode: {
    fontSize: 18,
    fontFamily: fonts.medium,
    color: colors.palette.blue04,
  } as TextStyle,

  NumberInputContainer: {
    width: BUTTON_WIDTH,
    marginTop: 6,
  } as ViewStyle,

  NumberInput: {
    paddingLeft: CC_WIDTH + 10,
    borderRadius: BORDER_RADIUS,
    height: BUTTON_HEIGHT,
    fontSize: 18,
    fontFamily: fonts.medium,
    color: colors.palette.blue04,
    backgroundColor: colors.palette.greyFA,
    borderWidth: 1,
    borderColor: colors.palette.greyE6,
  } as TextStyle,

  ReceiveOTPContainer: {
    flexDirection: 'row',
    marginTop: 4,
    width: BUTTON_WIDTH,
    height: 20,
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  HelperText: {
    fontFamily: fonts.medium,
    fontSize: 12,
  } as TextStyle,

  DescriptiveText: {
    textAlign: 'left',
    color: colors.palette.grey646,
  } as TextStyle,

  ErrorText: {
    textAlign: 'right',
    color: colors.palette.red4E,
  } as TextStyle,

  StartButtonContainer: {
    marginTop: SPACING,
    borderRadius: BORDER_RADIUS,
    height: BUTTON_HEIGHT,
    width: BUTTON_WIDTH,
    backgroundColor: colors.palette.green04,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  } as ViewStyle,

  DisabledButton: {
    opacity: 0.7,
    backgroundColor: colors.palette.greyA7,
  } as ViewStyle,

  NextText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.medium,
  } as TextStyle,

  AbsoluteCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  } as ViewStyle,
})
