import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    // justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 1,
  } as ViewStyle,

  SafeAreaContainer: {
    backgroundColor: colors.screenBackgroundColorLow,
    flex: 1
  } as ViewStyle,

  HeaderText: {
    color: colors.inverseBlackWhiteColor,
    fontSize: 16,
    lineHeight: 23,
    fontFamily: fonts.regular,
    marginTop: 13,
    marginBottom: 18,
    marginLeft: 18
  } as TextStyle,

  CardContainer: {
    marginHorizontal: 16,
    marginBottom: 21
  } as ViewStyle,

  TopContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    paddingTop: 8,
    paddingBottom: 8,
    borderBottomColor: colors.palette.greyB3,
    borderBottomWidth: 0.5,
    paddingRight: 11,
    paddingLeft: 13,
    alignItems: 'flex-end'
  } as ViewStyle,

  NotificationHeader: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  DetailMainContainer: {
    paddingBottom: 16,
    paddingRight: 20,
    paddingLeft: 14,
  } as ViewStyle,

  DetailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  DetailSubContainer: {
    marginTop: 8
  } as ViewStyle,

  DetailText: {
    flexWrap: 'wrap',
    fontSize: 10,
    textAlign: 'right',
    lineHeight: 15,
    color: isDark ? colors.palette.greyEB : colors.palette.greyFC,
    width: Device.horizontalScale(88),
  } as TextStyle,

  DetailTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 9
  } as ViewStyle,

  DetailAmountText: {
    fontSize: 10,
    textAlign: 'right',
    marginLeft: 11,
    color: isDark ? colors.palette.white : colors.palette.black00
  } as TextStyle,

  RightRowAmount: {
    minWidth: Device.horizontalScale(50),
  } as TextStyle,

  Center: {
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  NoDataBox: {
    alignItems: 'center',
    paddingTop: 10
  } as ViewStyle,

  FullFlex: {
    flex: 1
  } as ViewStyle,

  CodeTitleText: {
    color: colors.palette.greyB3,
    fontSize: 10,
    lineHeight: 15,
    fontFamily: fonts.regular
  } as TextStyle,

  NoDataText: {
    color: colors.palette.grey2B,
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.regular
  } as ViewStyle,

  CodeText: {
    color: isDark ? colors.palette.whiteEA : colors.palette.blue67,
    fontSize: 12,
    lineHeight: 17,
    fontFamily: fonts.regular,
    borderWidth: 1,
    borderColor: colors.palette.blue67,
    borderRadius: 2,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginTop: 1
  } as TextStyle,

  NotificationHeaderText: {
    color: isDark ? colors.palette.greyEB : colors.palette.greyFC,
    textAlign: 'left',
    fontSize: 12,
    lineHeight: 17,
  } as TextStyle,

  DateTimeHeader: { flexDirection: 'row' } as ViewStyle,

  DateTimeHeaderText: {
    color: colors.palette.greyB3,
    fontSize: 10,
    lineHeight: 15,
    fontFamily: fonts.regular
  } as TextStyle,
})
