export enum FlowType {
  SignInOtp = "SIGN_IN_OTP",
  ActivateLegacyUser = "ACTIVATE_LEGACY_USER",
  SignInCredential = "SIGN_IN_CREDENTIAL",
  SignUpOTP = "SIGN_UP_OTP",
  SignINTrueCaller = "SIGN_IN_TRUECALLER"
}

export enum MfaType {
  FirebaseMfa = "FIREBASE_MFA",
  CustomMfa = "CUSTOM_MFA"
}
