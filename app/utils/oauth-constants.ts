export enum FlowType {
  SignInOtp = 'SIGN_IN_OTP',
  ActivateLegacyUser = 'ACTIVATE_LEGACY_USER',
  SignInCredential = 'SIGN_IN_CREDENTIAL',
  SignUpOTP = 'SIGN_UP_OTP',
  SignInTrueCaller = 'SIGN_IN_TRUECALLER'
}

export enum MfaType {
  FirebaseMfa = 'FIREBASE_MFA',
  CustomMfa = 'CUSTOM_MFA'
}

export const SignInMethods = {
  SignInPhoneNumber: 'signUpInMethods.signInPhoneNumber',
  SignInCredentials: 'signUpInMethods.signInCredentials',
  SignUpNormal: 'signUpInMethods.signUpNormal',
  SignInTrueCaller: 'signUpInMethods.signInTrueCaller',
  AutoLogin: 'signUpInMethods.autoLogin'
}

export enum BannedType {
  HARD = 'hard',
  SOFT = 'soft',
  PARTIAL = 'partial',
  NON_BANNED = 'non-banned'
}