import { StyleSheet, TextStyle, ViewStyle, ImageStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '../../../../../../utils/device'

export const styles = StyleSheet.create({
  Container: {
  } as ViewStyle,

  CrossIconContainer: {
    alignItems: 'flex-end',
    paddingTop: 10,
    paddingRight: 10
  } as ViewStyle,

  SuccessImageContainer: {
    height: 152,
    alignItems: 'center',
  } as ViewStyle,

  SuccessImage: {
    width: '100%',
    height: '100%'
  } as ImageStyle,

  SuccessText: {
    marginTop: 18,
    fontSize: 18,
    fontFamily: fonts.bold,
    lineHeight: 22,
    color: colors.palette.green19,
    textAlign: 'center'
  } as TextStyle,

  SuccessSubText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    lineHeight: 17,
    color: colors.palette.grey9E,
    textAlign: 'center',
    marginBottom: 37,
    marginHorizontal: 20
  } as TextStyle,

  ContinueButtonContainer: {
    height: Device.insetBottom ? 76 : 56,
  } as ViewStyle,

  ContinueButton: {
    height: 40,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.blue04,
    marginHorizontal: 16
  } as ViewStyle,

  ContinueButtonText: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 14,
    lineHeight: 17
  } as TextStyle,
})
