import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '../../../../theme'

const FontSizeAndFamily = { fontSize: 12, fontFamily: fonts.regular }
const middle = {
  justifyContent: 'center',
  alignItems: 'center',
}

export const styles = StyleSheet.create({
  Flex: {
    flex: 1,
  },
  LoginButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 13,
    marginLeft: 10,
  } as ViewStyle,
  LobbyButtonPosition: {
    marginLeft: 14,
    marginRight: 4,
  },
  GoogleCardViewContainer: {
    flex: 1,
    height: 35,
    borderColor: colors.palette.greyE2,
    borderWidth: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    borderRadius: 4,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,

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

  EmailInputWrapper: {
    flexDirection: 'row',
    marginHorizontal: 14,
    alignItems: 'center',
  } as ViewStyle,

  MobileVerificationMobileNumber: {
    color: colors.palette.greyB3,
    ...FontSizeAndFamily,
  } as TextStyle,

  MobileVerificationVerificationLogo: {
    alignSelf: 'flex-end',
  },

  MobileVerificationVerificationMark: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 17,
    flex: 1,
  } as ViewStyle,

  MobileVerificationVerificationText: {
    color: colors.palette.grey61,
    ...FontSizeAndFamily,
  } as TextStyle,

  MobileVerificationWrapper: {
    flexDirection: 'row',
    borderColor: colors.palette.green22,
    borderRadius: 8,
    height: 66,
    alignItems: 'center',
    marginVertical: 12,
    marginHorizontal: 15,
    paddingHorizontal: 16,
    borderWidth: 1,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  OtpInputWrapper: {
    backgroundColor: colors.palette.transparent,
    marginTop: 11,
  } as ViewStyle,

  OtpNotificationText: {
    ...FontSizeAndFamily,
    color: colors.palette.white,
    marginLeft: 19,
  } as TextStyle,

  OtpNotificationWrapper: {
    backgroundColor: colors.palette.goldFB,
    borderRadius: 8,
    height: 61,
    marginHorizontal: 17,
    justifyContent: 'center',
  } as ViewStyle,

  VerifyButton: {
    marginTop: 4,
    marginBottom: 16,
    marginHorizontal: 15,
    borderRadius: 5,
    height: 50,
    backgroundColor: colors.palette.green22,
    ...middle,
  } as ViewStyle,

  VerifyButtonText: {
    fontSize: 16,
    color: colors.palette.white,
    fontFamily: fonts.regular,
  } as TextStyle,

  VerifyEmailEnvelopeLogoContainer: {
    paddingRight: 11,
  } as ImageStyle,

  VerifyEmailEnvelopeLogoWrapper: {
    flexDirection: 'row',
    marginHorizontal: 17,
    marginTop: 17,
    marginBottom: 6,
    alignItems: 'center',
  } as ViewStyle,

  VerifyEmailVerificationText: {
    color: colors.palette.grey61,
    ...FontSizeAndFamily,
  } as TextStyle,

  VerifyEmailWrapper: {
    backgroundColor: colors.palette.white,
    marginHorizontal: 16,
    paddingHorizontal: 10,
    paddingVertical: 20,
    justifyContent: 'center',
    shadowColor: colors.palette.shadowColor,
    shadowOpacity: 0.34,
    shadowRadius: 6.27,
    shadowOffset: {
      width: 0,
      height: 5,
      elevation: 10
    },
    borderRadius: 6
  } as ViewStyle,

  Wrapper: { backgroundColor: colors.palette.greyF2 } as ViewStyle,

})
