import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  ScreenContainer: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow
  } as ViewStyle,

  MainContainer: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow
  } as ViewStyle,

  ScrollView: {
    flexGrow: 1
  } as ViewStyle,

  KeyboardAvoidingView: {
    justifyContent: 'center',
    marginTop: 15,
    flex: 1,
  } as ViewStyle,

  CancelKYCButton: {
    backgroundColor: colors.palette.white,
    borderWidth: 2,
    borderColor: colors.palette.blue67
  } as ViewStyle,

  CancelKYCText: {
    color: colors.palette.blue67
  } as TextStyle,

  AbsoluteCenter: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2
  } as ViewStyle,

  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 60,
    justifyContent: 'flex-end'
  } as ViewStyle,

  UpperInnerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
    paddingHorizontal: 18,
  } as ViewStyle,

  LimitButton: {
    height: 36,
    borderRadius: 6,
    borderWidth: 1,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row'
  } as ViewStyle,

  IncreaseLimit: {
    borderColor: colors.palette.green22
  } as ViewStyle,

  DecreaseLimit: {
    borderColor: colors.palette.redD5
  } as ViewStyle,

  HeaderText: {
    fontSize: 16,
    lineHeight: 23,
    fontFamily: fonts.regular,
    color: colors.palette.black933,
    marginRight: 8,
  } as TextStyle,

  LimitText: {
    fontSize: 12,
    lineHeight: 17,
    fontFamily: fonts.regular,
  } as TextStyle,

  IncreaseLimitText: {
    color: colors.palette.green22
  } as TextStyle,

  GreyedOutBox: {
    opacity: 0.6
  } as ViewStyle,

  Rotate180: {
    transform: [{ rotate: '180deg' }]
  } as ViewStyle,

  DecreaseLimitText: {
    color: colors.palette.redD5
  } as TextStyle,

  BaaziCareText: {
    color: colors.palette.blue67,
    marginLeft: 9
  } as TextStyle,

  InputContainerText: {
    fontSize: 18,
    fontFamily: fonts.regular,
    color: colors.cardViewPrimaryLabelColor,
    textAlign: 'right'
  } as TextStyle,

  InputContainerStyle: {
    minWidth: 70,
    marginBottom: 0,
    marginTop: 0
  } as TextStyle,

  TextInputView: {
    alignContent: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  CardHeaderText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 20,
    color: colors.cardViewPrimaryLabelColor,
    marginBottom: 4
  } as TextStyle,

  CardWrapper: {
    paddingHorizontal: 18,
  } as ViewStyle,

  CardInner: {
    marginBottom: 18,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 14,
    paddingLeft: 10,
    paddingRight: 13,
    paddingBottom: 10
  } as ViewStyle,

  ItemContainer: {
    width: '100%'
  } as ViewStyle,

  FieldBetweenMargin: {
    marginTop: 10
  } as ViewStyle,

  CardItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  FieldTextWrapper: {
    flex: 1
  } as ViewStyle,

  ErrorContainer: {
    alignItems: 'center',
    width: '100%',
    minHeight: 12,
    marginTop: 4
  } as ViewStyle,

  ErrorText: {
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.regular,
    color: colors.palette.red06,
    textAlign: 'center'
  } as TextStyle,

  TransText: {
    fontSize: 12,
    lineHeight: 17,
    fontFamily: fonts.regular,
    color: colors.cardViewPrimaryLabelColor
  } as TextStyle,

  DescText: {
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey90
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

  TermsText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 15,
    color: colors.palette.red56,
    textAlign: 'center'
  } as TextStyle,

  FooterContainer: {
    backgroundColor: colors.inverseWhiteBlackColor,
    paddingTop: 15,
    paddingBottom: 20
  } as ViewStyle,

  CancelButton: {
    backgroundColor: colors.palette.white,
    borderWidth: 2,
    borderColor: colors.palette.greyFC
  } as ViewStyle,

  CancelText: {
    color: colors.palette.greyFC
  } as TextStyle,

  PopUpContent: {
    padding: 15,
    paddingBottom: 15,
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  PopUpRowView: {
    flexDirection: 'row',
    backgroundColor: colors.palette.blueF4,
    marginVertical: 2,
    width: '100%'
  } as ViewStyle,

  PopUpFirstColumnHeader: {
    width: '50%',
    borderTopLeftRadius: 4,
    padding: 5,
  } as ViewStyle,

  PopUpSecondColumnHeader: {
    width: '20%',
    padding: 5,
  } as ViewStyle,

  PopUpThirdColumnHeader: {
    width: '30%',
    borderTopRightRadius: 4,
    padding: 5,
  } as ViewStyle,

  PopUpTwoColumnHeader: {
    width: '40%',
    borderTopRightRadius: 4,
    padding: 5,
  } as ViewStyle,

  PopUpHeaderText: {
    color: colors.palette.black80,
    fontSize: 12,
    fontFamily: fonts.regular,
    alignSelf: 'flex-start',
    paddingLeft: 6,
  } as TextStyle,

  PopUpMessage: {
    color: colors.palette.greyFC,
    fontSize: 14,
    fontFamily: fonts.regular,
    alignSelf: 'center',
    paddingVertical: 6,
    textAlign: 'center'
  } as TextStyle,

})
