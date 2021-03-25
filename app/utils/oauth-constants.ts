export enum FlowType {
  SignInOtp = "SIGN_IN_OTP",
  ActivateLegacyUser = "ACTIVATE_LEGACY_USER",
  SignInCredential = "SIGN_IN_CREDENTIAL",
  SignInProvider = "SIGN_IN_PROVIDER",
  SignUpCredential = "SIGN_UP_CREDENTIAL",
  SignUpProvider = "SIGN_UP_PROVIDER",
}

export enum MfaType {
  FirebaseMfa = "FIREBASE_MFA",
  CustomMfa = "CUSTOM_MFA"
}
