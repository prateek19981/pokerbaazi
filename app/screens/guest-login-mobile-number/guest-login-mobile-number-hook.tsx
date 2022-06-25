import { useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { countryCode, Device, FlowType, MfaType, trackCustomEvent, trackEventCleverTap, TRACK_EVENTS } from '@utils'

export const useLoginMobile = () => {
  const [isLoading, setLoading] = useState<boolean>(false)
  const navigation = useNavigation()
  const store = useStores()
  const { referralCode = '' } = store.AuthStore

  const submitLoginDetails = async (phone) => {
    setLoading(true)
    try {
      const apiStatus = await store.AuthStore.signInSendOtp(phone, countryCode)
      trackCustomEvent(TRACK_EVENTS.OTP_SENT, store.AuthStore)
      trackEventCleverTap(TRACK_EVENTS.OTP_SENT, store.AuthStore)
      setLoading(false)
      if (apiStatus && typeof apiStatus === 'object' && 'mfa_flow' in apiStatus) {
        if (apiStatus.mfa_flow === 'CUSTOM_MFA') {
          if (apiStatus.flowType && apiStatus.flowType === FlowType.SignUpOTP) {
            store.AuthStore.signInSendOtp(phone, countryCode, false)
            navigation.navigate(Device.isSchool ? 'PokerSchoolGuestOneTimePassword' : 'GuestOneTimePassword', {
              flowType: FlowType.SignUpOTP,
              mfaType: MfaType.CustomMfa,
              phoneNo: phone,
              inviteCode: referralCode
            })
          }
          else {
            navigation.navigate(Device.isSchool ? 'PokerSchoolGuestOneTimePassword' : 'GuestOneTimePassword', {
              flowType: FlowType.SignInOtp,
              mfaType: MfaType.CustomMfa,
              phoneNo: phone,
            })
          }
        } else if (apiStatus.mfa_flow === 'FIREBASE_MFA') {
          navigation.navigate(Device.isSchool ? 'PokerSchoolGuestOneTimePassword' : 'GuestOneTimePassword', {
            flowType: FlowType.SignInOtp,
            mfaType: MfaType.FirebaseMfa,
            phoneNo: phone,
          })
        }
      } else if (apiStatus && 'errCode' in apiStatus) {
        if (apiStatus.errCode === 124) {
          navigation.navigate(Device.isSchool ? 'PokerSchoolGuestLoginCredentials' : 'GuestLoginCredentials')
        }
      } else {
        setLoading(false)
      }
    } catch (error) {
      setLoading(false)
    }
  }

  return { isLoading, submitLoginDetails }
}
