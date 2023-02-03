import RNOtpVerify from 'react-native-otp-verify'
import { Device } from '@baazi-games/rn-utils-device'
import { Sentry } from '../services/sentry'

export const OTPReader = {
  ...RNOtpVerify,

  startListeningForOtp: (otpHandler) => {
    if (Device.isAndroid) {
      RNOtpVerify.getOtp().then(() => RNOtpVerify.addListener((message: string) => {
        try {
          if (message) {
            const otp = /(\d{6})/g.exec(message)?.[1]
            otpHandler && otpHandler(otp, message)
          }
        } catch (e) {
          Sentry.log(`OTP listening error: ${e}`)
        }
      }))
    }
  },
}
