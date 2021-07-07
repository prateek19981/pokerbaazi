import { StyleSheet, TextStyle, ViewStyle, ImageStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '../../../../../utils/device'

export const styles = StyleSheet.create({
  Container: {
    // marginBottom: 500
  } as ViewStyle,

  CrossIconContainer: {
    alignItems: 'flex-end',
    paddingTop: 10,
    paddingRight: 10
  } as ViewStyle,

  SuccessImageContainer: {
    height: 152,
    alignItems: 'center',
    // marginTop: 8,
    // marginBottom: 38,
    // marginHorizontal: 20,
    // minHeight: Device.verticalScale(100),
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
    marginHorizontal: 60
  } as TextStyle
})
