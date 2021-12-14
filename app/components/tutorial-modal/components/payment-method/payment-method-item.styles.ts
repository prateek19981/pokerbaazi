import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  SectionTitleText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey67,
    marginLeft: 15,
    marginVertical: 13
  } as TextStyle,

  RecommendedContainer: {
    backgroundColor: colors.palette.white,
    paddingRight: 15,
    paddingLeft: 16,
  } as ViewStyle,

  RecommendedImageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: '2%'
  } as ViewStyle,

  MoreOptionWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: colors.palette.greyEB,
    height: 50
  } as ViewStyle,

  QuickPayButton: {
    height: 30,
    marginLeft: 14,
    backgroundColor: colors.palette.green22,
    alignItems: 'center',
    justifyContent: 'center',
    width: Device.horizontalScale(60),
    borderRadius: 4
  } as ViewStyle,

  QuickPayButtonText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    lineHeight: 20,
  } as TextStyle,

  PaytmLogo: {
    height: 15,
    width: 50
  } as ImageStyle,

  CancelKYCButton: {
    backgroundColor: colors.palette.white,
    borderWidth: 2,
    borderColor: colors.palette.blue67
  } as ViewStyle,

  CancelKYCText: {
    color: colors.palette.blue67
  } as TextStyle,

  SaveCardSectionContainer: {
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  TopArrowView: {
    paddingLeft: 20,
    paddingVertical: 10,
    width: '100%',
  } as ViewStyle,

  TopArrowTextView: {
    paddingTop: 10
  } as ViewStyle,

  ArrowText: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.medium,
    justifyContent: 'center',
    width: '100%',
    textAlign: 'center',
  } as TextStyle,

  ArrowView: {
    paddingLeft: '40%',
    paddingVertical: 13
  } as ViewStyle,
})
