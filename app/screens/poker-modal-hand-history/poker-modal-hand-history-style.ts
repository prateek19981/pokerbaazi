import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ModalContainer: {
    width: Device.screenWidth * 0.8,
  } as ViewStyle,

  SafeAreaContainer: {
    backgroundColor: colors.palette.black1C,
  } as ViewStyle,

  AbsoluteCenter: {
    position: 'absolute',
    top: 0,
    bottom: 40,
    right: 0,
    left: 0,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  Container: {
    height: '100%',
    backgroundColor: colors.palette.black18,
    justifyContent: 'space-between',
  } as ViewStyle,

  HeaderTextContainer: {
    flexDirection: 'row',
    marginLeft: Device.horizontalScale(71)
  } as ViewStyle,

  HeaderText: {
    marginTop: 4,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 17,
    lineHeight: 23
  } as TextStyle,

  HeaderContainer: {
    height: 95,
    paddingTop: 20,
    backgroundColor: colors.palette.black1C,
    justifyContent: 'space-between'
  } as ViewStyle,

  HeaderInfoContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  StakeContainer: {
    flexDirection: 'row',
    marginLeft: 14,
    marginBottom: Device.isIOS ? 8 : 0,
    justifyContent: 'flex-end',
    // alignItems: 'center',
  } as ViewStyle,

  StakeText: {
    color: colors.palette.white,
    fontSize: 11,
    fontFamily: fonts.regular,
  } as TextStyle,

  IdContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    marginRight: 5,
    marginBottom: Device.isIOS ? 8 : 0,
    flexDirection: 'row'
  } as ViewStyle,

  IdText: {
    color: colors.palette.grey82,
    fontSize: 11,
    fontFamily: fonts.regular,
  } as TextStyle,

  TabContainer: {
    flex: 1,
  } as ViewStyle,

  FooterContainer: {
    height: 60 + Device.insetBottom / 2,
    paddingLeft: Device.horizontalScale(77),
    paddingRight: Device.horizontalScale(18),
    justifyContent: 'center',
    backgroundColor: colors.palette.black1C,
  } as ViewStyle,

  RecordText: {
    color: colors.palette.white,
    fontSize: 13,
    fontFamily: fonts.regular,
    lineHeight: 19
  } as TextStyle,

  SliderText: {
    marginTop: 5,
    color: colors.palette.grey82,
    fontSize: 9,
    fontFamily: fonts.regular,
    lineHeight: 13
  } as TextStyle,

  FooterActionContainer: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  ArrowButtonContainer: {
    flex: 1,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 34,
  } as ViewStyle,

  RangeSliderCotainer: {
    position: 'absolute',
    bottom: 80,
    left: 0,
    width: '100%',
    backgroundColor: colors.palette.black1C,
    height: 38
  } as ViewStyle,

  SlideContainer: {
    alignItems: 'center'
  } as ViewStyle

})
