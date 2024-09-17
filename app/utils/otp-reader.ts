import RNOtpVerify from 'react-native-otp-verify'
import { Device } from '@baazi-games/rn-utils-device'
import { Logger } from '@services'

const OTP_REGEX = /(\d{6})/g

export const OTPReader = {
  ...RNOtpVerify,

  currentListener: null as ((message: string) => void) | null,

  startListeningForOtp: (otpHandler: (otp: string, message: string) => void): void => {
    if (Device.isAndroid) {
      if (OTPReader.currentListener) {
        RNOtpVerify.removeListener()
      }

      const listener = (message: string): void => {
        try {
          if (message) {
            OTP_REGEX.lastIndex = 0
            const matches = OTP_REGEX.exec(message)
            if (matches?.length) {
              otpHandler?.(matches[0], message)
            }
          }
        } catch (e) {
          Logger.error(`OTP listening error: ${e}`, e)
        }
      }

      RNOtpVerify.getOtp().then(() => {
        RNOtpVerify.addListener(listener)
        OTPReader.currentListener = listener
      })
    }
  },

  removeListener: (): void => {
    if (Device.isAndroid && OTPReader.currentListener) {
      RNOtpVerify.removeListener()
      OTPReader.currentListener = null
    }
  }
}
