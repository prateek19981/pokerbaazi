import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  Form: {
    borderRadius: 6,
    marginHorizontal: 20,
    paddingHorizontal: 17,
    paddingTop: 13,
    paddingBottom: 15,
    marginTop: 72,
  } as ViewStyle,

  CardInput: {
    marginTop: 17,
  } as ViewStyle,

  PinInput: {
    marginTop: 38,
  } as ViewStyle,

  VerifyText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.whiteEA : colors.palette.blue67,
  } as TextStyle,

  VerifiedText: {
    color: colors.palette.green65,
  } as TextStyle,

  GiftCardImgContainer: {
    alignSelf: 'center',
    marginTop: 70,
  } as ViewStyle,

  GiftCardImg: {
    width: 343,
    height: 212,
    resizeMode: 'contain',
  } as ImageStyle,

  Footer: {
    position: 'absolute',
    bottom: 0,
    height: Device.insetBottom + 75,
    width: '100%',
    paddingTop: 8,
    backgroundColor: colors.inverseWhiteBlackColor,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },

  RedeemButton: {
    width: 192,
    height: 45,
    borderRadius: 8,
    marginTop: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: isDark ? colors.palette.black27 : colors.palette.greyC9,
  },

  RedeemButtonSuccess: {
    backgroundColor: colors.palette.green22
  },

  RedeemText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,
})
