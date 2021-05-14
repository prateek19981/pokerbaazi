import RNOtpVerify from 'react-native-otp-verify'
import Device from './device'

export const OTPReader = {
  ...RNOtpVerify,

  startListeningForOtp: (otpHandler) => {
    if (Device.isAndroid) {
      RNOtpVerify.getOtp().then(p => RNOtpVerify.addListener((message: string) => {
        try {
          const otp = /(\d{6})/g.exec(message)[1]
          otpHandler && otpHandler(otp, message)
        } catch (e) {
          console.log('startListeningForOtp ', e)
        }
      }))
    }
  },
}
