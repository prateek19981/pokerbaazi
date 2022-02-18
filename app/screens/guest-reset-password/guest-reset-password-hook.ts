import { useState } from 'react'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { Device, getSignInParams } from '@utils'

export const useResetPassword = () => {
  const [isLoading, setLoading] = useState<boolean>(false)
  const store = useStores()
  const navigation = useNavigation()

  const submitDetails = async (uuid, password, otp) => {
    setLoading(true)
    const signInParams = await getSignInParams()
    const apiStatus = await store.AuthStore.forgetPassword({
      uuid,
      password,
      otp,
      'fingerprint_id': signInParams.device_fingerprint,
    })
    setLoading(false)
    if (typeof apiStatus === 'boolean') {
      navigation.navigate(Device.isSchool ? 'PokerSchoolGuestResetPasswordSuccess' : 'GuestResetPasswordSuccess')
    }
  }

  return { isLoading, submitDetails }
}
