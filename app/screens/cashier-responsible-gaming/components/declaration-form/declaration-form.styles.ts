import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  ScrollView: {
    flex: 1,
  } as ViewStyle,

  SubContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  LoaderContainer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: 0,
    left: 0,
  } as ViewStyle,

  UserText: {
    fontFamily: fonts.regular,
    color: colors.palette.black00,
    textDecorationStyle: 'solid',
    textDecorationColor: colors.headerColor,
    textDecorationLine: 'underline'
  } as TextStyle,

  DeclarationText: {
    fontFamily: fonts.regular,
    color: colors.palette.grey90,
    paddingVertical: 8,
    lineHeight: 21
  } as TextStyle,

  DataList: {
    paddingBottom: 16
  } as ViewStyle,

  DataContainer: {
    padding: 2,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderColor: colors.palette.black,
  } as ViewStyle,

  DataContainerNoBorder: {
    padding: 2,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,

  DataContainerWithoutBorder: {
    padding: 2,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 0,
    borderColor: colors.palette.black,
  } as ViewStyle,

  DataKey: {
    fontFamily: fonts.regular,
    fontSize: 14
  } as TextStyle,

  DataText: {
    color: colors.headerColor,
    alignItems: 'center',
    fontFamily: fonts.regular
  } as TextStyle,

  ButtonContainer: {
    height: 40,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 18,
    backgroundColor: colors.palette.green22,
    width: '50%',
    alignSelf: 'center'
  } as ViewStyle,

  DisableButton: {
    backgroundColor: colors.palette.greyDB,
  } as ViewStyle,

  ButtonText: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 16
  } as TextStyle,

  FooterText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 15,
    color: colors.palette.greyB3,
    textAlign: 'center',
    paddingHorizontal: 16,
    paddingTop: 10
  } as TextStyle,

  TermsContainer: {
    backgroundColor: colors.palette.white
  } as TextStyle,

  TermsTitle: {
    fontFamily: fonts.bold,
    fontSize: 12,
    lineHeight: 15,
    padding: 10,
  } as TextStyle,

  TermsText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    padding: 10,
    paddingBottom: 20,
    color: colors.palette.grey90
  } as TextStyle,

  FooterContainer: {
    backgroundColor: colors.inverseWhiteBlackColor,
    paddingTop: 15,
    paddingBottom: 20
  } as ViewStyle,

  BoldText: {
    fontFamily: fonts.bold,
    color: colors.palette.grey90
  } as TextStyle,

  CheckBoxContainer: {
    flexDirection: 'row',
    marginBottom: 32,
  } as ViewStyle,

  CheckBox: {
    height: 24,
    width: 24,
    borderRadius: 2,
    borderWidth: 2,
    borderColor: colors.palette.gre7A7,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  } as ViewStyle,

  Check: {
    height: 12,
    width: 12,
    backgroundColor: colors.palette.green22,
  } as ViewStyle,

  AcceptText: {
    flex: 1,
    fontFamily: fonts.regular,
    color: colors.palette.grey90
  } as TextStyle,

  CancelButton: {
    backgroundColor: colors.palette.white,
    borderWidth: 2,
    borderColor: colors.palette.blue67
  } as ViewStyle,

  CancelText: {
    color: colors.palette.blue67
  } as TextStyle,
})
