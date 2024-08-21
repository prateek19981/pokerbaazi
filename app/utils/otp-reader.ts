import RNOtpVerify from 'react-native-otp-verify'
import { Device } from '@baazi-games/rn-utils-device'
import { ErrorHandler } from '@services'

const OTP_REGEX = /(\d{6})/g

export const OTPReader = {
  ...RNOtpVerify,

  startListeningForOtp: (otpHandler: (otp: string, message: string) => void) => {
    if (Device.isAndroid) {
      RNOtpVerify.getOtp().then(() => RNOtpVerify.addListener((message: string) => {
        try {
          if (message) {
            OTP_REGEX.lastIndex = 0
            const matches = OTP_REGEX.exec(message)
            if (matches?.length) {
              otpHandler?.(matches[0], message)
            }
          }
        } catch (e) {
          ErrorHandler.log(`OTP listening error: ${e}`)
        }
      }))
    }
  }
}
