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
    elevation: 6
  } as ViewStyle,

  ContentContainer: {
    flexGrow: 1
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

  MobileVerificationContainer: {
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
    marginTop: 12,
    marginBottom: 12
  } as ViewStyle,

  VerifyEmailEnvelopeLogoWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  VerifyEmailEnvelopeLogoContainer: {
    paddingRight: 11,
  } as ImageStyle,

  VerifyEmailVerificationText: {
    color: colors.palette.grey61,
    ...FontSizeAndFamily,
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
    lineHeight: 15,
    marginHorizontal: 47
  } as TextStyle,

  NoteText: {
    fontSize: 10,
    color: colors.palette.grey9E
  } as TextStyle,

  CancelKYCButton: {
    backgroundColor: colors.palette.white,
    borderWidth: 2,
    borderColor: colors.palette.blue67
  } as ViewStyle,

  CancelKYCText: {
    color: colors.palette.blue67
  } as TextStyle,

  SwipeContentStyle: {
    paddingTop: 40,
  },

  SwipeContainerStyle: {
    flex: 0.9
  } as ViewStyle,

  ContainerLock: {
    alignItems: 'center',
    position: 'absolute',
    right: 0,
    left: 0,
    zIndex: 1,
    marginHorizontal: 16,
  } as ViewStyle,

  CrossIcon: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    marginRight: 10,
    marginBottom: -6,
  } as ImageStyle,

  AlertInfoContainer: {
    paddingTop: 50,
    marginTop: 33,
    backgroundColor: colors.palette.white,
    marginHorizontal: 16,
    borderRadius: 16,
  } as ViewStyle,

  InfoContainer: {
    alignItems: 'center'
  } as ViewStyle,

  EditEmail: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.blue04,
  } as TextStyle,

  Title: {
    fontFamily: fonts.medium,
    fontSize: 18,
    color: colors.palette.black00,
    alignSelf: 'center',
  },

  Desc: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.palette.black00,
    alignSelf: 'center',
    paddingTop: 20,
    paddingHorizontal: 10,
    paddingBottom: 25,
    textAlign: 'center'
  },

  ContainerSubmitButton: {
    paddingBottom: 20,
    paddingTop: 10,
    paddingHorizontal: 24,
  } as ViewStyle,

  ContainerButton: {
    height: 40,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    backgroundColor: colors.palette.blue04
  } as ViewStyle,

  ButtonText: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 16
  } as TextStyle,
})
