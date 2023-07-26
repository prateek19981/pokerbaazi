import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    margin: 10,
    marginHorizontal: 15,
    padding: 15,
    borderRadius: 10,
  } as ViewStyle,

  Title: {
    color: isDark ? colors.palette.white : colors.palette.black212,
    fontSize: 14,
    fontFamily: fonts.medium
  } as TextStyle,
  UpiText: {
    color: isDark ? colors.palette.white : colors.palette.black212,
    fontSize: 14,
    fontFamily: fonts.regular,
    lineHeight: 25
  } as TextStyle,

  UpiInput: {
    height: 45,
    paddingLeft: 20,
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.white,
    borderRadius: 8,
    marginTop: 10,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.white0E9 : colors.palette.grey54F,
    color: isDark ? colors.palette.white : colors.palette.black00
  } as TextStyle,

  CheckBoxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    marginVertical: 5
  } as ViewStyle,

  Checkbox: {
    marginLeft: 0,
    padding: 0,
    paddingRight: 0,
    marginRight: 5
  } as TextStyle,

  CheckboxText: {
    color: colors.palette.grey909,
    fontSize: 12,
    fontFamily: fonts.regular
  } as TextStyle,

  VerifyContainer: {
    height: 40,
    borderRadius: 8,
    backgroundColor: colors.palette.blueF7,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderWidth: 0
  } as ViewStyle,

  VerifyText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white
  },
  EditText: {
    fontFamily: fonts.medium,
    color: colors.palette.lightblue
  },

  IconContainer: {
    flex: 1,
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  RowDirection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  UPISuggestionView: {
    backgroundColor: colors.palette.blue220,
    alignSelf: 'baseline',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginTop: 8,
    borderWidth: 1,
    borderColor: colors.palette.grey03
  } as ViewStyle,
  ErrorTextStyle: {
    fontSize: 10,
    marginTop: 5,
    color: colors.palette.redD5,
  } as TextStyle,
  SuccessContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  } as ViewStyle,
  VerifyButtonDisabledContainer: {
    backgroundColor: colors.palette.grayE3,
  } as ViewStyle,
  SubmitTextDisabled: {
    color: colors.palette.greyA8,
  } as TextStyle,
  FetchingUpi: {
    fontSize: 10,
    color: isDark ? colors.palette.white : colors.palette.black212,
    paddingHorizontal: 10
  } as TextStyle
})
