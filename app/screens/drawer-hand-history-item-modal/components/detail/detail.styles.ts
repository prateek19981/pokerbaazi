import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  FullFlex: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  CardContainer: {
    marginLeft: 16,
    marginBottom: 14,
    marginRight: 15,
    marginTop: 10
  } as ViewStyle,

  ItemHeaderContainer: {
    paddingTop: 8,
    paddingLeft: 8,
    paddingBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyEB,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  ItemBodyContainer: {
    paddingTop: 12,
    paddingBottom: 3,
    paddingLeft: 8
  } as ViewStyle,

  DetailRowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 11
  } as ViewStyle,

  ActionTextContainer: {
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: 2,
    backgroundColor: colors.palette.blue67,
    minWidth: 33
  } as ViewStyle,

  ActionText: {
    fontSize: 10,
    lineHeight: 15,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    textAlign: 'center'
  } as TextStyle,

  UserActionTextContainer: {
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: 2,
    backgroundColor: colors.palette.grey777,
    minWidth: 40,
    marginRight: 14
  } as ViewStyle,

  ItemHeaderText: {
    fontSize: 10,
    lineHeight: 15,
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.regular,
    width: Device.horizontalScale(110)
  } as ViewStyle,

  UserActionText: {
    fontSize: 10,
    lineHeight: 15,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    textAlign: 'center'
  } as TextStyle,

  UsernameContainer: {
    width: Device.horizontalScale(120),
    paddingLeft: 12
  } as ViewStyle,

  UsernameText: {
    fontSize: 10,
    lineHeight: 15,
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.regular,
  } as TextStyle,

  ChipText: {
    fontSize: 10,
    lineHeight: 15,
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.regular,
    marginLeft: 3
  } as TextStyle,
})
