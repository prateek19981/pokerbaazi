import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  ScreenContainer: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  Container: {
    marginHorizontal: 15,
    marginTop: 14,
  } as ViewStyle,

  ItemHeader: {
    flexDirection: 'row',
    minHeight: 35,
    paddingLeft: 13,
    paddingRight: 11,
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: colors.palette.greyBEB
  } as ViewStyle,

  HeaderLeftText: {
    fontSize: 12,
    lineHeight: 17,
    fontFamily: fonts.regular,
    color: colors.cardViewPrimaryLabelColor
  } as TextStyle,

  HeaderRightText: {
    fontSize: 10,
    lineHeight: 15,
    fontFamily: fonts.regular,
    color: colors.palette.greyB3
  } as TextStyle,

  ItemBody: {
    paddingRight: 10,
    paddingBottom: 19,
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  ItemBodyFieldsContainer: {
    flex: 1
  } as ViewStyle,

  FieldContainer: {
    flexDirection: 'row',
    alignSelf: 'flex-end',
    marginTop: 12
  } as ViewStyle,

  FieldName: {
    fontSize: 10,
    lineHeight: 15,
    fontFamily: fonts.regular,
    color: colors.cardViewPrimaryLabelColor,
    maxWidth: Device.horizontalScale(120),
    textAlign: 'right'
  } as TextStyle,

  FieldValue: {
    fontSize: 10,
    lineHeight: 15,
    fontFamily: fonts.regular,
    color: colors.cardViewPrimaryLabelColor,
    textAlign: 'right',
    width: Device.horizontalScale(50)
  } as TextStyle,

  Center: {
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  FullFlex: {
    flex: 1
  } as ViewStyle,

  NoDataText: {
    color: colors.palette.grey2B,
    fontSize: 12,
    lineHeight: 15,
    fontFamily: fonts.regular
  } as ViewStyle,
})
