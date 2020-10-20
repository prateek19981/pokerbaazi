import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ModalContainer: {
    width: Device.screenWidth * 0.8,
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
    fontSize: 16,
    lineHeight: 23
  } as TextStyle,

  HeaderContainer: {
    height: 71,
    marginTop: 44,
  } as ViewStyle,

  HeaderInfoContainer: {
    flexDirection: 'row',
    flex: 1,
  } as ViewStyle,

  StakeContainer: {
    marginLeft: 14,
    marginBottom: 5,
    justifyContent: 'flex-end',
    alignItems: 'center',
  } as ViewStyle,

  StakeText: {
    color: colors.palette.white,
    fontSize: 13,
    fontFamily: fonts.regular,
  } as TextStyle,

  IdContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    marginRight: 5,
    marginBottom: 5
  } as ViewStyle,

  IdText: {
    color: colors.palette.grey82,
    fontSize: 13,
    fontFamily: fonts.regular,
    lineHeight: 19
  } as TextStyle,

  TabContainer: {
    flex: 1,
  } as ViewStyle,

  FooterContainer: {
    height: 80,
    marginLeft: Device.horizontalScale(77),
    marginRight: Device.horizontalScale(18),
    justifyContent: 'center'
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
    alignItems: 'center'
  } as ViewStyle,

  ArrowButtonContainer: {
    flex: 1,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 34,
    marginBottom: 15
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
