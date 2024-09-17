import { useState } from 'react'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { getSignInParams } from '@utils'

export const useResetPassword = (): { isLoading: boolean; submitDetails: (uuid: string, password: string, otp: string) => Promise<void> } => {
  const [isLoading, setLoading] = useState<boolean>(false)
  const store = useStores()
  const navigation = useNavigation()

  const submitDetails = async (uuid: string, password: string, otp: string): Promise<void> => {
    setLoading(true)
    const signInParams = await getSignInParams()
    const apiStatus = await store.AuthStore.forgetPassword({
      uuid,
      password,
      otp,
      'fingerprint_id': signInParams.device_fingerprint
    })
    setLoading(false)
    if (typeof apiStatus === 'boolean') {
      navigation.navigate('GuestResetPasswordSuccess')
    }
  }

  return { isLoading, submitDetails }
}
