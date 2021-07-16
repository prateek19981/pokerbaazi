import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const width = Device.screenWidth

export const styles = StyleSheet.create({

  BackgroundImage: {
    ...StyleSheet.absoluteFillObject,
  },

  Container: {
    flex: 1,
    // backgroundColor: colors.palette.greyF2,
  } as ViewStyle,

  Wrapper: {
    backgroundColor: colors.palette.white,
    justifyContent: 'center',
  } as ViewStyle,

  TopContainer: {
    backgroundColor: colors.palette.blue04,
    // paddingVertical: 20,
    justifyContent: 'center',
  } as ViewStyle,

  InputContainer: {
    flexDirection: 'row',
    backgroundColor: colors.palette.white,
    borderRadius: 4,
    padding: 0,
    marginHorizontal: 20,
    marginVertical: 10,
    alignItems: 'center'
  } as ViewStyle,

  InitialLayout: {
    width: width,
    height: 43,
  },

  IndicatorStyle: {
    height: 3,
    width: 107,
    backgroundColor: colors.palette.blue04,
    marginHorizontal: (width / 2 - 107) / 2,
  } as ViewStyle,

  LabelStyle: {
    fontSize: 12,
    lineHeight: 17,
    justifyContent: 'center',
    alignItems: 'center',
  } as TextStyle,

  ForgotPasswordView: {
    justifyContent: 'center',
  } as ViewStyle,

  CouponInputText: {
    borderRadius: 4,
    backgroundColor: colors.palette.white,
    padding: 5,
    width: 80,
    fontFamily: fonts.regular,
    color: colors.palette.black00,
    fontSize: 14,
    lineHeight: 17,
    alignSelf: 'center',
  } as TextStyle,

  ApplyText: {
    right: 17,
    fontFamily: fonts.regular,
    color: colors.palette.blue04,
    fontSize: 14,
    lineHeight: 17,
    alignSelf: 'center',
  } as TextStyle,

  TabsContainer: {
    // borderBottomWidth: 10,
    // borderColor: colors.palette.greyF2,
    height: 43,
    backgroundColor: colors.palette.white,
    flexGrow: 1,
  } as ViewStyle,

  TabsShadowContainer: {
    backgroundColor: colors.palette.white,
    height: 43,
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  } as ViewStyle,

  FlatListContentContainer: {
    paddingBottom: 20,
  } as ViewStyle,
})
