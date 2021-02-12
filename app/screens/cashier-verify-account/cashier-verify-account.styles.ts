import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

const FontSizeAndFamily = { fontSize: 12, fontFamily: fonts.regular }

const middle = {
  justifyContent: 'center',
  alignItems: 'center',
}

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
  } as ViewStyle,

  KeyboardView: {
    flex: 1,
  } as ViewStyle,

  Loader: {
    zIndex: 1,
    ...StyleSheet.absoluteFillObject,
  } as ViewStyle,

  ContentContainer: {
    flexGrow: 1,
  } as ViewStyle,

  MobileVerificationWrapper: {
    flexDirection: 'row',
    borderColor: colors.palette.green22,
    borderRadius: 8,
    height: 66,
    alignItems: 'center',
    marginTop: 12,
    marginHorizontal: 15,
    paddingHorizontal: 16,
    borderWidth: 1,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  MobileVerficationContainer: {
    marginLeft: 11
  } as ViewStyle,

  MobileVerificationText: {
    color: colors.palette.grey61,
    ...FontSizeAndFamily,
    lineHeight: 17
  } as TextStyle,

  MobileVerificationMobileNumber: {
    color: colors.palette.greyB3,
    ...FontSizeAndFamily,
    lineHeight: 17
  } as TextStyle,

  MobileVerificationVerificationMark: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    flex: 1,
  } as ViewStyle,

  MobileVerificationVerificationLogo: {
    alignSelf: 'flex-end',
  } as ViewStyle,

  VerifyEmailWrapper: {
    marginHorizontal: 16,
    paddingHorizontal: 16,
    paddingTop: 17,
    paddingBottom: 40,
    justifyContent: 'center',
    marginTop: 12
  } as ViewStyle,

  VerifyEmailEnvelopeLogoWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  VerifyEmailVerificationText: {
    color: colors.palette.grey61,
    ...FontSizeAndFamily,
  } as TextStyle,

  VerifyEmailEnvelopeLogoContainer: {
    paddingRight: 11,
  } as ImageStyle,

  LoginButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 22,
    alignItems: 'center'
  } as ViewStyle,

  FBCardViewContainer: {
    flex: 1,
    height: 35,
    borderColor: colors.palette.greyE2,
    borderWidth: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    marginRight: 15
  } as ViewStyle,

  GoogleCardViewContainer: {
    flex: 1,
    height: 35,
    borderColor: colors.palette.greyE2,
    borderWidth: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
  } as ViewStyle,

  GoogleButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    width: '100%',
    height: '100%',
  } as ViewStyle,

  FacebookText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.black,
    marginHorizontal: 7,
  } as TextStyle,

  GoogleText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.black,
    marginHorizontal: 7,
  } as TextStyle,

  OptionDivider: {
    color: colors.palette.grey71,
    fontFamily: fonts.regular,
    fontSize: 12,
    textAlign: 'center',
  } as TextStyle,

  EmailInputWrapper: {
    marginTop: 25,
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  EmailInputInputWrapper: {
    flex: 3,
  } as ViewStyle,

  EmailInputOtpButton: {
    flex: 1,
    backgroundColor: colors.palette.blue04,
    borderRadius: 2,
    ...middle,
    height: 30,
  } as ViewStyle,

  EmailInputOtpButtonText: {
    color: colors.palette.white,
    ...FontSizeAndFamily,
  } as TextStyle,

  ChangeButtonContainer: {
    marginTop: 31,
    marginHorizontal: 30
  } as ViewStyle,

  ChangeButtonText: {
    fontSize: 16,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    textAlign: 'center',
    lineHeight: 23
  } as TextStyle,

  ChangeButton: {
    paddingTop: 9,
    paddingBottom: 8,
    backgroundColor: colors.palette.blue04,
    borderRadius: 5,
    height: 50
  } as ViewStyle,

  ButtonRadius: {
    borderRadius: 5
  } as ViewStyle,

  NoteContainer: {
    fontFamily: fonts.regular,
    fontSize: 10,
    textAlign: 'center',
    marginTop: 23,
    color: colors.palette.redD5,
    lineHeight: 15
  } as TextStyle,

  NoteText: {
    fontSize: 10,
    color: colors.palette.grey9E
  } as TextStyle
})
